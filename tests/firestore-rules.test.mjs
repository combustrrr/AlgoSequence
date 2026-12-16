import { readFileSync } from 'node:fs';
import { before, after, test } from 'node:test';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-algosequence',
    firestore: { host: '127.0.0.1', port: 8080, rules: readFileSync('firestore.rules', 'utf8') },
  });
  await env.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), 'questions/q1'), { concept: 'C1', problemText: 'Practice' });
    await setDoc(doc(context.firestore(), 'userProgress/owner'), { userId: 'student', streak: 1 });
  });
});
after(async () => { await env?.cleanup(); });

test('ordinary users can read questions but cannot modify the shared bank', async () => {
  const db = env.authenticatedContext('student').firestore();
  await assertSucceeds(getDoc(doc(db, 'questions/q1')));
  await assertFails(updateDoc(doc(db, 'questions/q1'), { problemText: 'Tampered' }));
  await assertFails(setDoc(doc(db, 'questions/new'), { problemText: 'Injected' }));
});
test('question administration requires a trusted custom claim', async () => {
  const db = env.authenticatedContext('administrator', { admin: true }).firestore();
  await assertSucceeds(updateDoc(doc(db, 'questions/q1'), { problemText: 'Reviewed' }));
});
test('client-created mastery and submissions are denied', async () => {
  const db = env.authenticatedContext('student').firestore();
  await assertFails(setDoc(doc(db, 'userProgress/new'), { userId: 'student', isMastered: true }));
  await assertFails(updateDoc(doc(db, 'userProgress/owner'), { streak: 999 }));
  await assertFails(setDoc(doc(db, 'submissions/new'), { userId: 'student', isCorrect: true }));
  await assertSucceeds(getDoc(doc(db, 'userProgress/owner')));
  await assertFails(getDoc(doc(env.authenticatedContext('other').firestore(), 'userProgress/owner')));
});
test('unauthenticated question access is denied', async () => {
  await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'questions/q1')));
});
