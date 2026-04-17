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
  lastQuestionId: string | null;
  answeredQuestionIds: string[];
}

export const sequencingService = {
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
        lastQuestionId: null,
        answeredQuestionIds: []
      };
      const docRef = await addDoc(collection(db, 'userProgress'), newProgress);
      return { id: docRef.id, ...newProgress };
    }
    const docData = snap.docs[0];
    return { id: docData.id, ...docData.data() } as UserProgress;
  },

  async getNextQuestion(userId: string, conceptId: string): Promise<Question | null> {
    const progress = await this.getUserProgress(userId, conceptId);
    
    // Algorithm logic
    let targetErrorType = ERROR_TYPES[progress.currentErrorTypeIndex];
    
    let questionsQuery;
    if (progress.mode === 'sequential') {
      // Find a question in current error type that hasn't been answered correctly yet (or just hasn't been answered?)
      // The rules say "forced re-solve": if last was wrong, stay in same type.
      questionsQuery = query(
        collection(db, 'questions'),
        where('concept', '==', conceptId),
        where('errorType', '==', targetErrorType)
      );
    } else {
      // Random mode: avoid last error type if possible
      questionsQuery = query(
        collection(db, 'questions'),
        where('concept', '==', conceptId)
      );
    }

    const snap = await getDocs(questionsQuery);
    let questions = snap.docs.map(d => ({ id: d.id, ...d.data() as any } as Question));
    
    // Exclude last question if possible
    let filtered = questions.filter(q => q.id !== progress.lastQuestionId);
    if (filtered.length === 0) filtered = questions; // If no others, allow same (though bank should be bigger)

    // Further exclude answered questions if in sequential mode and trying to find a "unique" one for attempt counting?
    // Actually, "Only new unique questions increase attempt count."
    // Let's pick a question.
    
    if (progress.mode === 'random') {
      const unused = filtered.filter(q => !progress.answeredQuestionIds.includes(q.id));
      if (unused.length > 0) {
        return unused[Math.floor(Math.random() * unused.length)];
      }
      return filtered[Math.floor(Math.random() * filtered.length)];
    } else {
      // Sequential: try to find an unused one in this error type
      const unusedInType = filtered.filter(q => !progress.answeredQuestionIds.includes(q.id));
      if (unusedInType.length > 0) {
        return unusedInType[0]; // Take the first available
      }
      // If all used in this type, pick any in this type that wasn't the very last
      return filtered[0];
    }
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

    let { attempts, streak, mode, currentErrorTypeIndex, isMastered, answeredQuestionIds } = progress;

    // 1. Attempt Counting: "Only new unique questions increase attempt count."
    const isNewQuestion = !answeredQuestionIds.includes(question.id);
    if (isNewQuestion) {
      attempts += 1;
      answeredQuestionIds.push(question.id);
    }

    // 2. Streak Requirement: "Must be correct, must be first time seeing, no hints used."
    const isValidStreak = isCorrect && isNewQuestion && !usedHint;
    if (isValidStreak) {
      streak += 1;
    } else {
      streak = 0;
    }

    // 3. Sequential Progress / Mode Switching
    if (mode === 'sequential') {
      if (isCorrect && !usedHint) {
        // Move to next error type
        currentErrorTypeIndex = (currentErrorTypeIndex + 1) % ERROR_TYPES.length;
      } else {
        // Stay in same error type (Forced Re-solve)
        // No change to currentErrorTypeIndex
      }
    }

    // 4. Random Mode Trigger: "If attempts >= 8 but streak < 4"
    if (mode === 'sequential' && attempts >= 8 && streak < 4) {
      mode = 'random';
    }

    // 5. Concept Mastery: "Attempts >= 8 and Streak >= 4"
    if (attempts >= 8 && streak >= 4) {
      isMastered = true;
    }

    // Update DB
    await updateDoc(progressDoc, {
      attempts,
      streak,
      mode,
      currentErrorTypeIndex,
      isMastered,
      answeredQuestionIds,
      lastQuestionId: question.id
    });

    // Record submission
    await addDoc(collection(db, 'submissions'), {
      userId,
      questionId: question.id,
      conceptId: question.concept,
      isCorrect,
      usedHint,
      timestamp: serverTimestamp()
    });

    return { attempts, streak, isMastered, mode };
  }
};
