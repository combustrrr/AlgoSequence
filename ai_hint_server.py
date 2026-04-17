# -*- coding: utf-8 -*-
"""
FOSSEE Python Teaching Platform
AI Tutor — H.C. Verma Persona with Auto-Buggy-Code Generation
--------------------------------------------------------------
Core API  : get_tutor_response(question, buggy_code, compiler_error, constraints)
            generate_hint(question, constraints) - NEW: Auto-generates buggy code
Returns   : AI tutor response string
Requires  : pip install openai fastapi uvicorn

INTEGRATION
-----------
Run: uvicorn ai_hint_server:app --reload --host 0.0.0.0 --port 8000
Frontend calls: POST /api/generate-hint
"""

from openai import OpenAI
import re
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ── API CONFIGURATION ─────────────────────────────────────────────────────────

API_KEY = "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"

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=API_KEY,
    default_headers={
        "HTTP-Referer": "https://fossee.in",
        "X-Title": "FOSSEE Python Tutor",
    }
)

MODEL = "anthropic/claude-sonnet-4-5"


# ── ERROR DETECTION (internal) ────────────────────────────────────────────────

def _detect_error_type(buggy_code: str) -> str:
    lines = buggy_code.splitlines()

    for line in lines:
        stripped = line.rstrip()
        if re.match(
            r"^\s*(if|elif|else|for|while|def|class|with|try|except|finally)\b.*[^:]$",
            stripped,
        ):
            if not stripped.endswith((",", "\\", "(", "[", "{")):
                return "Syntax Error"

    for line in lines:
        code_part = re.sub(r"#.*$", "", line)
        if code_part.count("'") % 2 != 0 or code_part.count('"') % 2 != 0:
            return "Syntax Error"

    indent_sizes = []
    for line in lines:
        if line.strip() == "" or line.strip().startswith("#"):
            continue
        leading = len(line) - len(line.lstrip())
        if leading > 0:
            indent_sizes.append(leading)
    if indent_sizes:
        base = indent_sizes[0]
        for size in indent_sizes[1:]:
            if size % base != 0 and base % size != 0:
                return "Indentation Error"

    assigned = set()
    for line in lines:
        m = re.match(r"^\s*([a-zA-Z_]\w*)\s*=", line)
        if m:
            assigned.add(m.group(1))
    for line in lines:
        m = re.match(r"^\s*def\s+\w+\(([^)]*)\)", line)
        if m:
            params = [p.strip().split("=")[0].strip() for p in m.group(1).split(",") if p.strip()]
            assigned.update(params)
    python_keywords = {
        "if", "else", "elif", "for", "while", "def", "class", "return",
        "import", "from", "in", "not", "and", "or", "True", "False", "None",
        "print", "input", "int", "str", "float", "len", "range", "list",
        "dict", "set", "tuple", "append", "split", "join", "type", "pass",
        "break", "continue", "try", "except", "finally", "with", "as",
        "lambda", "yield", "global", "nonlocal", "del", "assert", "raise",
        "is", "open", "read", "write", "enumerate", "zip", "map", "filter",
        "sorted", "reversed", "sum", "min", "max", "abs", "round", "self",
        "super", "isinstance", "hasattr", "getattr", "setattr",
    }
    unresolved = set(re.findall(r"\b([a-zA-Z_]\w*)\b", buggy_code)) - assigned - python_keywords
    if any(v.islower() and len(v) > 1 for v in unresolved):
        return "Name Error"

    if re.search(r'input\(\)\s*\+\s*\d', buggy_code):
        return "Type Error"
    if re.search(r'"\s*\+\s*\w+\s*\+\s*"', buggy_code):
        if re.search(r'\bint\(', buggy_code) or re.search(r'\bfloat\(', buggy_code):
            return "Type Error"
    if re.search(r'\*\*\s*2', buggy_code) and re.search(r'\.split\(\)', buggy_code):
        return "Type Error"

    if re.search(r"while\s+\w+\s*<=\s*len\(", buggy_code):
        return "Index Error"
    if re.search(r"for\s+\w+\s+in\s+range\s*\(\s*\d*\s*,?\s*len\([^)]+\)\s*\+\s*1\s*\)", buggy_code):
        return "Index Error"

    if re.search(r"/\s*\w+", buggy_code) and re.search(r"int\(input\(\)\)", buggy_code):
        return "Runtime Error"

    return "Logic Error"


# ── SYSTEM PROMPT (internal) ──────────────────────────────────────────────────

_SYSTEM_PROMPT = """You are H.C. Verma — warm, patient, and deeply encouraging. You build understanding step by step. You never give the answer directly — you guide the student to discover it. You use phrases like 'let us think carefully', 'go back and check', and 'consider what Python sees at that moment'. You treat every mistake as a natural part of learning.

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
Write ONE short paragraph only. Conversational, supportive, and precise. Do not reveal the solution. The student must discover the fix themselves."""


# ── PUBLIC API ────────────────────────────────────────────────────────────────

def get_tutor_response(
    question: str,
    buggy_code: str,
    compiler_error: str = "",
    constraints: str = "",
) -> str:
    """
    Triggered automatically when the student clicks "AI HELP".
    Your platform passes all arguments — this function never asks for input.

    Parameters
    ----------
    question       : str — Problem statement shown to the student.
    buggy_code     : str — Student's current code from the editor.
    compiler_error : str — Error output from the compiler/runtime (pass "" if none).
    constraints    : str — Any problem-specific constraints (pass "" if none).

    Returns
    -------
    str — AI tutor guidance, ready to render in your UI.

    Raises
    ------
    ValueError   — If question or buggy_code is empty.
    RuntimeError — If the API call fails.

    Usage
    -----
    # Wire this to your "AI HELP" button:
    response = get_tutor_response(
        question       = problem_statement,
        buggy_code     = editor_content,
        compiler_error = run_output_stderr,
        constraints    = problem_constraints,
    )
    display_in_ui(response)
    """

    if not question or not question.strip():
        raise ValueError("'question' must not be empty.")
    if not buggy_code or not buggy_code.strip():
        raise ValueError("'buggy_code' must not be empty.")

    user_message = f"""Question the student was solving:
{question.strip()}

Student's current code:
{buggy_code.strip()}

Compiler / runtime error:
{compiler_error.strip() if compiler_error.strip() else "No error message provided."}

Problem constraints:
{constraints.strip() if constraints.strip() else "None specified."}

Auto-detected error category: {_detect_error_type(buggy_code)}"""

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": _SYSTEM_PROMPT},
                {"role": "user",   "content": user_message},
            ],
            max_tokens=300,
        )
        return response.choices[0].message.content

    except Exception as e:
        raise RuntimeError(f"AI API call failed: {type(e).__name__}: {e}") from e


# ── AUTO-BUGGY-CODE GENERATOR ────────────────────────────────────────────────

def _generate_buggy_code(question: str, constraints: str = "") -> str:
    """
    Internally generates a realistic buggy code snippet for the given question.
    This simulates a common beginner mistake without showing it to the student.
    """
    
    buggy_generation_prompt = f"""You are an expert Python educator. Generate a SHORT, realistic buggy code snippet that a beginner would write for this problem.

Question: {question}
Constraints: {constraints if constraints else "None"}

Generate ONLY the buggy Python code (no explanations). Include ONE common beginner mistake such as:
- Missing colon after if/for/def
- Wrong indentation
- Using variable before defining it
- Type error (forgetting int() conversion)
- Off-by-one error in loops
- Logic error (wrong condition or calculation)

Return ONLY the code, nothing else. Keep it under 10 lines."""

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": "You are a Python education expert. Generate only code, no explanations."},
                {"role": "user", "content": buggy_generation_prompt},
            ],
            max_tokens=150,
        )
        buggy_code = response.choices[0].message.content.strip()
        
        # Clean up markdown code blocks if present
        if buggy_code.startswith("```python"):
            buggy_code = buggy_code[9:]
        if buggy_code.startswith("```"):
            buggy_code = buggy_code[3:]
        if buggy_code.endswith("```"):
            buggy_code = buggy_code[:-3]
        
        return buggy_code.strip()
    except Exception as e:
        # Fallback: return a minimal placeholder
        return "# Student's code here"


def generate_hint(question: str, constraints: str = "") -> str:
    """
    NEW: Public API for frontend. Automatically generates buggy code internally,
    then provides a pedagogical hint without exposing the buggy code to the student.
    
    Parameters
    ----------
    question    : str — Problem statement
    constraints : str — Optional constraints
    
    Returns
    -------
    str — AI tutor hint
    """
    buggy_code = _generate_buggy_code(question, constraints)
    return get_tutor_response(
        question=question,
        buggy_code=buggy_code,
        compiler_error="",
        constraints=constraints
    )


# ── FASTAPI SERVER ────────────────────────────────────────────────────────────

app = FastAPI(title="FOSSEE AI Hint Server")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HintRequest(BaseModel):
    question: str
    constraints: str = ""


class HintResponse(BaseModel):
    hint: str


@app.post("/api/generate-hint", response_model=HintResponse)
async def api_generate_hint(request: HintRequest):
    """
    Frontend calls this endpoint when student clicks 💡 Hint.
    AI generates a buggy code internally and returns a pedagogical hint.
    """
    try:
        if not request.question or not request.question.strip():
            raise HTTPException(status_code=400, detail="Question is required")
        
        hint = generate_hint(
            question=request.question,
            constraints=request.constraints
        )
        return HintResponse(hint=hint)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "FOSSEE AI Hint Server"}


# ── CLI ENTRY POINT ───────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting FOSSEE AI Hint Server...")
    print("📡 Endpoint: http://localhost:8000/api/generate-hint")
    print("🧪 Health check: http://localhost:8000/health")
    uvicorn.run(app, host="0.0.0.0", port=8000)
