import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localDemoProgress } from './localDemoProgress';
import type { UserProgress } from './sequencingService';

test('practice records are owner-scoped copies and clear with the session', () => {
  localDemoProgress.clear();
  const record: UserProgress = {
    id: 'practice-1', userId: 'owner', conceptId: 'C1', attempts: 0, streak: 0,
    isMastered: false, mode: 'sequential', currentErrorTypeIndex: 0,
    lastErrorTypeIndex: null, forcedRetries: 0, answeredQuestionIds: [], recentQuestionIds: [],
  };
  localDemoProgress.save(record);
  record.streak = 999;
  assert.equal(localDemoProgress.get(record.id, 'owner').streak, 0);
  assert.throws(() => localDemoProgress.get(record.id, 'other'));
  assert.deepEqual(localDemoProgress.list('other'), []);
  localDemoProgress.clear();
  assert.throws(() => localDemoProgress.get(record.id, 'owner'));
});
