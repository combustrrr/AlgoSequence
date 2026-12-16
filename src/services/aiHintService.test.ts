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
      assert.ok(result.hint.includes('Add your own OpenRouter key'));
      assert.equal(result.debugInfo.userMessage, 'Code stays in the browser for hint generation.');
    }
  } finally {
    globalThis.fetch = previous;
  }
});

test('BYOK goes only in the authorization header to the fixed provider endpoint', async () => {
  const previous = globalThis.fetch;
  const key = 'test-only-key';
  globalThis.fetch = async (url, init) => {
    assert.equal(url, 'https://openrouter.ai/api/v1/chat/completions');
    assert.equal((init?.headers as Record<string, string>).Authorization, `Bearer ${key}`);
    assert.equal(init?.credentials, 'omit');
    assert.equal(init?.redirect, 'error');
    assert.ok(!String(init?.body).includes(key));
    return new Response(JSON.stringify({ choices: [{ message: { content: 'Trace the loop boundary.' } }] }));
  };
  try {
    const result = await aiHintService.getHint('Question', 'print(1)', '', '', key);
    assert.equal(result.hint, 'Trace the loop boundary.');
    assert.ok(!JSON.stringify(result).includes(key));
  } finally { globalThis.fetch = previous; }
});

test('provider failures never expose raw errors or credentials', async () => {
  const previous = globalThis.fetch;
  const key = 'test-only-private-value';
  try {
    for (const failure of [
      async () => { throw new Error(key); },
      async () => new Response(key, { status: 401 }),
      async () => new Response('{}'),
    ]) {
      globalThis.fetch = failure;
      const result = await aiHintService.getHint('Question', '', '', '', key);
      assert.ok(result.hint.startsWith('AI hint unavailable'));
      assert.ok(!JSON.stringify(result).includes(key));
    }
  } finally { globalThis.fetch = previous; }
});
