import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aiHintService } from './aiHintService';

test('local hints work without credentials or network access', async () => {
  const previous = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('Network must not be used'); };
  try {
    for (const [error, expected] of [
      ['SyntaxError', 'colons'], ['IndentationError', 'indentation'],
      ['NameError', 'variable'], ['TypeError', 'types'],
      ['IndexError', 'positions'], ['ZeroDivisionError', 'divisors'],
      ['', 'small example'],
    ]) {
      const result = await aiHintService.getHint('Question', '', error);
      assert.ok(result.hint.includes(expected), error);
      assert.ok(result.hint.includes('Remote AI hints are disabled'));
      assert.equal(result.debugInfo.userMessage, 'Code stays in the browser for hint generation.');
    }
  } finally {
    globalThis.fetch = previous;
  }
});
