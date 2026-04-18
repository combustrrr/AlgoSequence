import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  updateDoc, 
  setDoc, 
  getDoc,
  serverTimestamp,
  addDoc,
  limit
} from 'firebase/firestore';
import { db, auth } from '../firebase.ts';

export const ERROR_TYPES = [
  'Syntax',
  '(J) Conceptual',
  '(A) Input',
  '(C) Variable',
  '(H) Array/String',
  '(E) Condition',
  '(G) Loop',
  '(D) Computation',
  '(F) Branching',
  '(B) Output'
];

export interface Question {
  id: string;
  concept: string;
  errorType: string;
  clusterId: string;
  trapDesc: string;
  problemText: string;
  testCases: { input: any; output: any; hidden: boolean }[];
  solutionCode: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  conceptId: string;
  attempts: number;
  streak: number;
  isMastered: boolean;
  mode: 'sequential' | 'random';
  currentErrorTypeIndex: number;
  lastErrorTypeIndex: number | null;
  forcedRetries: number;
  answeredQuestionIds: string[]; // acts as seenQuestionIds mapped to user class
  recentQuestionIds: string[];
}

function pickRandomExcluding(max: number, exclude: number | null): number {
  if (max <= 1) return 0;
  let idx;
  do {
    idx = Math.floor(Math.random() * max);
  } while (idx === exclude);
  return idx;
}

export const sequencingService = {
  async getAllProgress(userId: string): Promise<UserProgress[]> {
    const q = query(
      collection(db, 'userProgress'),
      where('userId', '==', userId)
    );
    const snap = await getDocs(q);
    return snap.docs.map(docData => {
      const data = docData.data();
      return { 
        id: docData.id, 
        ...data,
        forcedRetries: data.forcedRetries || 0,
        recentQuestionIds: data.recentQuestionIds || [],
        lastErrorTypeIndex: data.lastErrorTypeIndex ?? null
      } as UserProgress;
    });
  },

  async startConcept(userId: string, conceptId: string): Promise<void> {
    const q = query(
      collection(db, 'userProgress'),
      where('userId', '==', userId),
      where('conceptId', '==', conceptId),
      limit(1)
    );
    const snap = await getDocs(q);
    
    const resetData = {
      attempts: 0,
      streak: 0,
      mode: 'sequential',
      currentErrorTypeIndex: 0,
      lastErrorTypeIndex: null,
      forcedRetries: 0,
      answeredQuestionIds: [],
      recentQuestionIds: []
      // We do not reset isMastered so they keep the badge on the menu, 
      // but they can practice again from zero.
    };

    if (!snap.empty) {
       await updateDoc(snap.docs[0].ref, resetData);
    } else {
       await addDoc(collection(db, 'userProgress'), {
         userId,
         conceptId,
         isMastered: false,
         ...resetData
       });
    }
  },

  async getUserProgress(userId: string, conceptId: string): Promise<UserProgress> {
    const q = query(
      collection(db, 'userProgress'),
      where('userId', '==', userId),
      where('conceptId', '==', conceptId),
      limit(1)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      const newProgress: Omit<UserProgress, 'id'> = {
        userId,
        conceptId,
        attempts: 0,
        streak: 0,
        isMastered: false,
        mode: 'sequential',
        currentErrorTypeIndex: 0,
        lastErrorTypeIndex: null,
        forcedRetries: 0,
        answeredQuestionIds: [],
        recentQuestionIds: []
      };
      const docRef = await addDoc(collection(db, 'userProgress'), newProgress);
      return { id: docRef.id, ...newProgress };
    }
    const docData = snap.docs[0];
    const data = docData.data();
    return { 
      id: docData.id, 
      ...data,
      forcedRetries: data.forcedRetries || 0,
      recentQuestionIds: data.recentQuestionIds || [],
      lastErrorTypeIndex: data.lastErrorTypeIndex ?? null
    } as UserProgress;
  },

  async getNextQuestion(userId: string, conceptId: string): Promise<Question | null> {
    const progress = await this.getUserProgress(userId, conceptId);
    
    const bankQuery = query(collection(db, 'questions'), where('concept', '==', conceptId));
    const snap = await getDocs(bankQuery);
    if (snap.empty) return null;
    let bank = snap.docs.map(d => ({id: d.id, ...d.data() as any} as Question));

    let targetErrorTypeIndex = progress.mode === 'random' 
        ? pickRandomExcluding(ERROR_TYPES.length, progress.lastErrorTypeIndex)
        : progress.currentErrorTypeIndex;
    
    // Safety check for sequential mode looking for empty pools
    if (progress.mode === 'sequential') {
      let foundAvailable = false;
      for(let i=0; i<ERROR_TYPES.length; i++) {
         let checkType = ERROR_TYPES[(progress.currentErrorTypeIndex + i) % ERROR_TYPES.length];
         if (bank.filter(q => q.errorType === checkType && !progress.answeredQuestionIds.includes(q.id)).length > 0) {
            targetErrorTypeIndex = (progress.currentErrorTypeIndex + i) % ERROR_TYPES.length;
            foundAvailable = true;
            break;
         }
      }
      // If nothing found normally, it will fallback below
    }

    let targetErrorType = ERROR_TYPES[targetErrorTypeIndex];
    let pool = bank.filter(q => q.errorType === targetErrorType);
    
    // Filter out seen & recent
    let available = pool.filter(q => !progress.answeredQuestionIds.includes(q.id) && !progress.recentQuestionIds.includes(q.id));

    // Handle pool exhaustion: Reset recent exclusion first
    if (available.length === 0) {
      available = pool.filter(q => !progress.answeredQuestionIds.includes(q.id));
    }

    // Handle complete error type exhaustion: Global fallback to any unseen
    if (available.length === 0) {
      available = bank.filter(q => !progress.answeredQuestionIds.includes(q.id));
    }

    // Extreme fallback: Serve anything if everything is seen
    if (available.length === 0) {
      available = bank;
    }

    return available[Math.floor(Math.random() * available.length)];
  },

  async submitAnswer(
    userId: string, 
    progressId: string, 
    question: Question, 
    isCorrect: boolean, 
    usedHint: boolean
  ) {
    const progressDoc = doc(db, 'userProgress', progressId);
    const snap = await getDoc(progressDoc);
    const progress = snap.data() as UserProgress;

    const isFirstTime = !(progress.answeredQuestionIds || []).includes(question.id);
    const goldenYes = isCorrect && !usedHint && isFirstTime;
    const qErrorTypeIndex = ERROR_TYPES.indexOf(question.errorType);

    let { attempts, streak, mode, currentErrorTypeIndex, lastErrorTypeIndex, forcedRetries, answeredQuestionIds, recentQuestionIds, isMastered } = progress;
    
    answeredQuestionIds = answeredQuestionIds || [];
    recentQuestionIds = recentQuestionIds || [];
    forcedRetries = forcedRetries || 0;
    lastErrorTypeIndex = lastErrorTypeIndex ?? null;

    let rule = "";
    let decision = "";

    const CONFIG = { minAttempts: 8, requiredStreak: 4, maxForcedRetries: 2, exclusionLimit: 3 };

    if (isFirstTime) {
      answeredQuestionIds.push(question.id);
    }
    recentQuestionIds.push(question.id);
    if (recentQuestionIds.length > CONFIG.exclusionLimit) recentQuestionIds.shift();

    if (goldenYes) {
      // ✅ [YES] Path
      streak++;
      if (isFirstTime) attempts++;
      forcedRetries = 0;
      
      if (mode === 'sequential') {
          currentErrorTypeIndex = (qErrorTypeIndex + 1) % ERROR_TYPES.length;
          rule = "Correct Answer → Advance Sequence";
          decision = `Advancing logic queue to: ${ERROR_TYPES[currentErrorTypeIndex].replace(/^\([^)]+\)\s/, '')}`;
      } else {
          rule = "Correct Answer → Random Indexed";
          decision = "Module node successfully indexed";
      }
    } else {
      // ❌ [NO] Path
      streak = 0;
      lastErrorTypeIndex = qErrorTypeIndex;
      if (isFirstTime) attempts++;
      
      if (forcedRetries < CONFIG.maxForcedRetries) {
         forcedRetries++;
         rule = usedHint ? "Hint Used → Penalize Streak + Soft Re-solve" : "Incorrect Answer → Forced Re-solve";
         if (mode === 'sequential') {
            decision = `Strict routing locked on: ${ERROR_TYPES[qErrorTypeIndex].replace(/^\([^)]+\)\s/, '')}`;
         } else {
            decision = `Random mode locked on same type: ${ERROR_TYPES[qErrorTypeIndex].replace(/^\([^)]+\)\s/, '')}`;
         }
      } else {
         forcedRetries = 0;
         rule = "Max Retries Reached → Escape Deadlock";
         if (mode === 'sequential') {
            currentErrorTypeIndex = (qErrorTypeIndex + 1) % ERROR_TYPES.length;
            decision = `Advancing to next error type algorithm: ${ERROR_TYPES[currentErrorTypeIndex].replace(/^\([^)]+\)\s/, '')}`;
         } else {
            decision = "Advancing strictly to new random type";
         }
      }
    }

    // Check: Attempts >= 8?
    if (attempts >= CONFIG.minAttempts) {
        if (streak >= CONFIG.requiredStreak) {
            isMastered = true;
            rule = "Gate Passed + Streak Sufficient → Mastery Unlocked";
            decision = "Logic Sequence Complete";
        } else {
            if (mode === 'sequential') {
                mode = 'random';
                rule = "Gate Passed but Low Streak → Mode Drift";
                decision = "Sequential Lock Released → Moving to Random Mode";
            }
        }
    }

    // Update DB
    await updateDoc(progressDoc, {
      attempts,
      streak,
      mode,
      currentErrorTypeIndex,
      lastErrorTypeIndex,
      forcedRetries,
      isMastered,
      answeredQuestionIds,
      recentQuestionIds
    });

    // Record submission externally
    await addDoc(collection(db, 'submissions'), {
      userId,
      questionId: question.id,
      conceptId: question.concept,
      isCorrect,
      usedHint,
      timestamp: serverTimestamp()
    });

    return { 
      attempts, 
      streak, 
      isMastered, 
      mode, 
      currentErrorTypeIndex,
      rule,
      decision 
    };
  }
};
