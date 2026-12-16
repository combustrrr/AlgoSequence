// Keep hints local until an authenticated, rate-limited server integration exists.
// Browser code and build-time environment variables cannot protect provider keys.
export const aiHintService = {
  async getHint(
    _question: string,
    buggyCode: string,
    compilerError = '',
    _constraints = '',
  ): Promise<{ hint: string; debugInfo: { systemPrompt: string; userMessage: string; error?: string } }> {
    const context = `${buggyCode}\n${compilerError}`;
    const checks: [RegExp, string][] = [
      [/syntax/i, 'Check colons, matching brackets and quotation marks around the indicated line.'],
      [/indent/i, 'Check which statements belong inside each block and keep indentation consistent.'],
      [/name/i, 'Check that each variable is defined before use and its spelling is consistent.'],
      [/type/i, 'Check the types of the values in this operation and whether input needs conversion.'],
      [/index/i, 'Check the first and last valid positions before accessing the sequence.'],
      [/runtime|division|zero/i, 'Trace the values just before the failing operation, including zero divisors.'],
    ];
    const guidance = checks.find(([pattern]) => pattern.test(context))?.[1]
      ?? 'Trace one small example step by step and compare the actual result with the expected result.';
    return {
      hint: `Local debugging hint: ${guidance} Remote AI hints are disabled in this demo.`,
      debugInfo: {
        systemPrompt: 'Local rule-based guidance; no model request is made.',
        userMessage: 'Code stays in the browser for hint generation.',
      },
    };
  },
};
