"""A small agent: a model, three tools and a loop. It uses only the standard library of Python.

python agent.py             run the agent
python agent.py --chatbot   send the same request to the same model, without tools
"""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

API_URL = os.environ.get("LLM_API_URL", "https://api.mistral.ai/v1/chat/completions")
API_KEY = os.environ.get("LLM_API_KEY", "")
MODEL = os.environ.get("LLM_MODEL", "mistral-5-0-flash")

FOLDER = Path(__file__).parent / "files"
MAX_STEPS = 10

CHATBOT = "You are a chatbot for an accountant. You have no tools and no access to files. Never invent data."
SYSTEM = "You help an accountant. Use your tools to work with the files of the folder. Never invent data."
GOAL = (
    "Today is 2026-12-28. Find the unpaid invoices that are more than 30 days late, "
    "and write one short reminder for each customer in reminders.txt."
)


# --- The tools: ordinary functions, run by this program and never by the model ---

def list_files():
    return "\n".join(sorted(path.name for path in FOLDER.iterdir()))


def read_file(name):
    return safe_path(name).read_text(encoding="utf-8")


def write_file(name, content):
    print(f"\n--- The agent wants to write {name} ---\n{content}\n---")
    if input("Allow? (y/n) ").strip().lower() != "y":
        return "Refused by the user. Do not try again."
    safe_path(name).write_text(content, encoding="utf-8")
    return f"{name} was written."


def safe_path(name):
    path = (FOLDER / name).resolve()
    if path.parent != FOLDER.resolve():
        raise ValueError("This file is outside the folder.")
    return path


TOOLS = {"list_files": list_files, "read_file": read_file, "write_file": write_file}


# --- The description of the tools: this is all that the model sees ---

def describe(tool, description, **parameters):
    properties = {key: {"type": "string", "description": text} for key, text in parameters.items()}
    schema = {"type": "object", "properties": properties, "required": list(parameters)}
    return {"type": "function", "function": {"name": tool, "description": description, "parameters": schema}}


DESCRIPTIONS = [
    describe("list_files", "List the names of all the files in the folder."),
    describe("read_file", "Read a text file of the folder.", name="Name of the file"),
    describe("write_file", "Create or replace a text file in the folder.",
             name="Name of the file", content="Full text of the file"),
]


def call_model(messages, tools=None):
    body = {"model": MODEL, "messages": messages}
    if tools:
        body["tools"] = tools
    request = urllib.request.Request(
        API_URL,
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {API_KEY}"},
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            answer = json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(f"The API refused the request ({error.code}): {error.read().decode()}")
    return answer["choices"][0]["message"], answer["usage"]


def text_of(message):
    """Return the text of an answer. Some models send a list of parts, with their reasoning in separate parts."""
    content = message["content"] or ""
    if isinstance(content, str):
        return content
    return "".join(part["text"] for part in content if part["type"] == "text")


def run_tool(call):
    """Run one tool call. An error becomes a text, so that the model can read it and correct itself."""
    try:
        arguments = json.loads(call["function"]["arguments"])
        return TOOLS[call["function"]["name"]](**arguments)
    except Exception as error:
        return f"Error: {error}"


def run_agent(goal):
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": goal}]
    for step in range(1, MAX_STEPS + 1):
        message, usage = call_model(messages, DESCRIPTIONS)
        messages.append(message)
        print(f"\nStep {step}: {usage['prompt_tokens']} tokens read, {usage['completion_tokens']} written")
        if not message.get("tool_calls"):
            return text_of(message)  # no tool call: the model gives its final answer
        for call in message["tool_calls"]:
            print(f"  action: {call['function']['name']} {call['function']['arguments'][:70]}")
            result = run_tool(call)
            print(f"  result: {result[:70]!r}")
            messages.append({"role": "tool", "tool_call_id": call["id"], "content": result})
    return f"Stopped: the agent did not finish in {MAX_STEPS} steps."


def run_chatbot(request):
    message, usage = call_model([{"role": "system", "content": CHATBOT}, {"role": "user", "content": request}])
    print(f"{usage['prompt_tokens']} tokens read, {usage['completion_tokens']} written\n")
    return text_of(message)


if __name__ == "__main__":
    print(run_chatbot(GOAL) if "--chatbot" in sys.argv else run_agent(GOAL))
