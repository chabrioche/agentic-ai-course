"""A small loop: a model writes, a program checks, and the errors start a new round. Standard library only.

python loop.py                       run the loop once, and show each round
python loop.py --compare 20          compare four ways to work, with 20 runs of each
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

API_URL = os.environ.get("LLM_API_URL", "https://api.mistral.ai/v1/chat/completions")
API_KEY = os.environ.get("LLM_API_KEY", "")
MODEL = os.environ.get("LLM_MODEL", "mistral-small-2603")

MAX_ROUNDS = 6
MAX_TOKENS = 10_000

GOAL = """Write a payment reminder in English to Karim Haddad, of the company Bois et Fils.
Invoice F-102, of 850 EUR, was due on 2 November 2026. Today is 28 December 2026.

Rules:
- The whole text has between 70 and 80 words.
- No sentence has more than 12 words.
- The text contains "F-102", "850 EUR" and "2 November 2026".
- The text does not contain the words "urgent", "please" or "unfortunately".

Write only the text of the reminder, in one paragraph, without a subject and without a signature."""


# --- The check: an ordinary program, with no model ---

def check(text):
    """Return the list of the errors. An empty list means that the goal is reached."""
    errors = []
    words = len(text.split())
    if words < 70:
        errors.append(f"The text has {words} words. Add between {70 - words} and {80 - words} words.")
    if words > 80:
        errors.append(f"The text has {words} words. Remove between {words - 80} and {words - 70} words.")
    for sentence in re.split(r"(?<=[.!?])\s+", text.strip()):
        length = len(sentence.split())
        if length > 12:
            errors.append(f'This sentence has {length} words. Cut it in two, because the maximum is 12: "{sentence}"')
    for expected in ("F-102", "850 EUR", "2 November 2026"):
        if expected not in text:
            errors.append(f'"{expected}" is missing.')
    for forbidden in ("urgent", "please", "unfortunately"):
        if re.search(rf"\b{forbidden}\b", text, re.IGNORECASE):
            errors.append(f'The word "{forbidden}" is forbidden.')
    return errors


# --- The model ---

def ask(prompt):
    """Send one request, with an empty context. Return the text and the number of tokens."""
    body = json.dumps({"model": MODEL, "messages": [{"role": "user", "content": prompt}]}).encode()
    headers = {"Content-Type": "application/json", "Authorization": f"Bearer {API_KEY}"}
    for wait in (5, 20, 60, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(API_URL, body, headers), timeout=120) as response:
                answer = json.load(response)
            break
        except urllib.error.HTTPError as error:
            if error.code not in (429, 500, 502, 503) or wait is None:
                sys.exit(f"The API refused the request ({error.code}): {error.read().decode()}")
            time.sleep(wait)
    content = answer["choices"][0]["message"]["content"] or ""
    if not isinstance(content, str):  # some models send their reasoning in separate parts
        content = "".join(part["text"] for part in content if part["type"] == "text")
    return content.strip(), answer["usage"]["total_tokens"]


# --- The loop ---

def run_loop(show=print, precise=True):
    """Write, check, and start again with the errors, until the check passes or a limit is reached."""
    prompt, previous, spent = GOAL, "", 0
    for round_number in range(1, MAX_ROUNDS + 1):
        text, tokens = ask(prompt)
        spent += tokens
        errors = check(text)
        show(f"\nRound {round_number}: {len(errors)} error(s), {spent} tokens in total")
        for error in errors:
            show(f"  - {error}")
        if not errors:
            return "passed", text, round_number, spent
        if spent >= MAX_TOKENS:
            return "stopped: token limit", text, round_number, spent
        if text == previous:
            return "stopped: no progress", text, round_number, spent
        previous = text
        # The next round starts with an empty context. It receives only the goal, the last text and its errors.
        feedback = "\n- ".join(errors) if precise else "The text does not follow all the rules."
        prompt = f"{GOAL}\n\nPrevious text:\n{text}\n\nErrors to correct:\n- {feedback}"
    return "stopped: round limit", text, MAX_ROUNDS, spent


def run_once():
    """One request, without a loop."""
    text, tokens = ask(GOAL)
    return "finished", text, 1, tokens


def run_self_check():
    """The same loop, but the model itself says when the text is correct."""
    text, spent = ask(GOAL)
    for round_number in range(1, MAX_ROUNDS + 1):
        answer, tokens = ask(f"{GOAL}\n\nPrevious text:\n{text}\n\nCheck each rule. If the text follows all the rules, "
                             "answer only DONE. If not, write only the corrected text.")
        spent += tokens
        if answer.strip(" .*") == "DONE":
            return "declared done", text, round_number, spent
        text = answer
    return "stopped: round limit", text, MAX_ROUNDS, spent


def compare(runs):
    ways = {
        "One request": run_once,
        "Loop, the model checks": run_self_check,
        "Loop, the program checks, vague message": lambda: run_loop(lambda line: None, precise=False),
        "Loop, the program checks, precise message": lambda: run_loop(lambda line: None),
    }
    for name, way in ways.items():
        with ThreadPoolExecutor(4) as pool:  # 4 runs at the same time
            results = list(pool.map(lambda _: way(), range(runs)))
        correct = sum(not check(text) for _, text, _, _ in results)
        rounds, tokens = (sum(result[i] for result in results) / runs for i in (2, 3))
        print(f"\n{name}: {correct} of {runs} correct, on average {rounds:.1f} rounds and {tokens:.0f} tokens")
        for status in sorted({result[0] for result in results}):
            print(f"  {status}: {sum(result[0] == status for result in results)}")


if __name__ == "__main__":
    if "--compare" in sys.argv:
        compare(int(sys.argv[-1]))
    else:
        status, reminder, _, _ = run_loop()
        print(f"\nResult: {status}\n\n{reminder}")
