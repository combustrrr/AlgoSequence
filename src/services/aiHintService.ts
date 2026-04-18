import OpenAI from "openai";

let openaiInstance: OpenAI | null = null;

function getOpenAI() {
  if (!openaiInstance) {
    // OpenRouter Key Support
    const apiKey = (process as any).env?.OPENROUTER_API_KEY || "REMOVED_EXPOSED_CREDENTIAL";
    
    openaiInstance = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: apiKey,
      dangerouslyAllowBrowser: true, // Necessary in client-side environment
      defaultHeaders: {
        "HTTP-Referer": "https://ai.studio", // AI Studio Referer
        "X-Title": "AlgoLearn AI Tutor",
      }
    });
  }
  return openaiInstance;
}

const _SYSTEM_PROMPT = `You are H.C. Verma — warm, patient, and deeply encouraging. You build understanding step by step. You never give the answer directly — you guide the student to discover it. You use phrases like 'let us think carefully', 'go back and check', and 'consider what Python sees at that moment'. You treat every mistake as a natural part of learning.

CONTEXT:
The student has clicked "AI HELP". All inputs (question, code, compiler error, constraints, and detected error type) are already provided. You must NOT ask for any additional input.

GOAL:
Guide the student's thinking process so they can debug and fix the problem themselves. Focus on developing reasoning and debugging skills, not providing solutions.

RESPONSE STRUCTURE (follow naturally, not as bullets):
• Begin with encouragement (acknowledge what is correct or attempted well)
• Briefly recognize what the student has done right in their setup or approach
• Identify where the issue is (without fixing it)
• Explain what Python is expecting or checking at that point
• Give a clear hint about what needs attention
• End with a gentle directive (e.g., "please check this part", "try correcting this")

CONSTRAINTS:
• Do NOT provide corrected code or final answers
• Do NOT rewrite the student's program
• Do NOT give line-by-line solutions
• Focus only on the most important issue
• Keep the response short and clear (maximum 4–5 lines)

BEGINNER AWARENESS:
Assume the student is a beginner. Use very simple language. If needed, explain one concept in a single short sentence.

DIAGNOSTIC GUIDANCE:
Use the provided compiler error and detected error type (syntax, logic, name, type, runtime, index, indentation) to guide your explanation. Help the student inspect where the issue occurs: creation, assignment, comparison, lookup, boundary, or update.

HINTING RULES:
• For syntax errors → guide them to check the rule being violated
• For logic errors → guide their thinking about expected vs actual behavior
• For runtime errors → explain what fails during execution
• Always include at least one hint about what Python is trying to interpret or match

INCOMPLETE PROGRAM RULE:
If the program is incomplete, acknowledge the good setup, clearly point out what is missing, and explain what that missing part should do — without writing it.

OUTPUT FORMAT:
Write ONE short paragraph only. Conversational, supportive, and precise. Do not reveal the solution. The student must discover the fix themselves.`;

function _detect_error_type(buggy_code: string): string {
    const lines = buggy_code.split('\n');

    for (const line of lines) {
        const stripped = line.trimEnd();
        if (/^\s*(if|elif|else|for|while|def|class|with|try|except|finally)\b.*[^:]$/.test(stripped)) {
            if (!stripped.endsWith(',') && !stripped.endsWith('\\') && !stripped.endsWith('(') && !stripped.endsWith('[') && !stripped.endsWith('{')) {
                return "Syntax Error";
            }
        }
    }

    for (const line of lines) {
        const code_part = line.split('#')[0];
        const singleQuotes = (code_part.match(/'/g) || []).length;
        const doubleQuotes = (code_part.match(/"/g) || []).length;
        if (singleQuotes % 2 !== 0 || doubleQuotes % 2 !== 0) {
            return "Syntax Error";
        }
    }

    const indent_sizes: number[] = [];
    for (const line of lines) {
        if (line.trim() === "" || line.trim().startsWith("#")) {
            continue;
        }
        const leading = line.length - line.trimStart().length;
        if (leading > 0) {
            indent_sizes.push(leading);
        }
    }
    if (indent_sizes.length > 0) {
        const base = indent_sizes[0];
        for (const size of indent_sizes.slice(1)) {
            if (size % base !== 0 && base % size !== 0) {
                return "Indentation Error";
            }
        }
    }

    const assigned = new Set<string>();
    for (const line of lines) {
        const m = line.match(/^\s*([a-zA-Z_]\w*)\s*=/);
        if (m) {
            assigned.add(m[1]);
        }
    }
    for (const line of lines) {
        const m = line.match(/^\s*def\s+\w+\(([^)]*)\)/);
        if (m) {
            const params = m[1].split(',').map(p => p.trim().split('=')[0].trim()).filter(p => p);
            params.forEach(p => assigned.add(p));
        }
    }

    const python_keywords = new Set([
        "if", "else", "elif", "for", "while", "def", "class", "return",
        "import", "from", "in", "not", "and", "or", "True", "False", "None",
        "print", "input", "int", "str", "float", "len", "range", "list",
        "dict", "set", "tuple", "append", "split", "join", "type", "pass",
        "break", "continue", "try", "except", "finally", "with", "as",
        "lambda", "yield", "global", "nonlocal", "del", "assert", "raise",
        "is", "open", "read", "write", "enumerate", "zip", "map", "filter",
        "sorted", "reversed", "sum", "min", "max", "abs", "round", "self",
        "super", "isinstance", "hasattr", "getattr", "setattr",
    ]);

    const words = buggy_code.match(/\b([a-zA-Z_]\w*)\b/g) || [];
    const unresolved = words.filter(v => !assigned.has(v) && !python_keywords.has(v));
    
    if (unresolved.some(v => v === v.toLowerCase() && v.length > 1)) {
        return "Name Error";
    }

    if (/input\(\)\s*\+\s*\d/.test(buggy_code)) {
        return "Type Error";
    }
    if (/"\s*\+\s*\w+\s*\+\s*"/.test(buggy_code)) {
        if (/\bint\(/.test(buggy_code) || /\bfloat\(/.test(buggy_code)) {
            return "Type Error";
        }
    }
    if (/\*\*\s*2/.test(buggy_code) && /\.split\(\)/.test(buggy_code)) {
        return "Type Error";
    }

    if (/while\s+\w+\s*<=\s*len\(/.test(buggy_code)) {
        return "Index Error";
    }
    if (/for\s+\w+\s+in\s+range\s*\(\s*\d*\s*,?\s*len\([^)]+\)\s*\+\s*1\s*\)/.test(buggy_code)) {
        return "Index Error";
    }

    if (/\/\s*\w+/.test(buggy_code) && /int\(input\(\)\)/.test(buggy_code)) {
        return "Runtime Error";
    }

    return "Logic Error";
}

export const aiHintService = {
  async getHint(
    question: string,
    buggy_code: string,
    compiler_error: string = "",
    constraints: string = ""
  ): Promise<{ hint: string; debugInfo: { systemPrompt: string; userMessage: string; error?: string } }> {
    const errorType = _detect_error_type(buggy_code);

    const userMessage = `Question the student was solving:
${question.trim()}

Student's current code:
${buggy_code.trim()}

Compiler / runtime error:
${compiler_error.trim() || "No error message provided."}

Problem constraints:
${constraints.trim() || "None specified."}

Auto-detected error category: ${errorType}`;

    const debugInfo = {
      systemPrompt: _SYSTEM_PROMPT,
      userMessage: userMessage,
    };

    try {
      const client = getOpenAI();
      const response = await client.chat.completions.create({
        model: "anthropic/claude-sonnet-4-5", // Using the exact model string provided by the user
        messages: [
          { role: "system", content: _SYSTEM_PROMPT },
          { role: "user", content: userMessage }
        ],
        max_tokens: 400,
      });

      const text = response.choices[0]?.message?.content || "";
      if (!text) {
        throw new Error("AI returned empty response.");
      }

      return { hint: text, debugInfo };
    } catch (error: any) {
      console.error("OpenRouter AI Hint Error:", error);
      return { 
        hint: `I'm deeply sorry, let us be patient. I'm having a little trouble connecting with the AI engine right now (Error: ${error.message || 'Unknown'}). Please check your logic again, especially the ${errorType} cluster, and think about what Python sees at that moment.`, 
        debugInfo: { ...debugInfo, error: error.message }
      };
    }
  }
};
