"""A small agent: a local model, three tools and a loop. It uses only the standard library of Python.

python agent.py             run the agent
python agent.py --no-check  run the agent without the two checks of the program
python agent.py --chatbot   send the same request to the same model, without tools
"""
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

OLLAMA = "http://localhost:11434/api/chat"  # Ollama runs the model on this computer
MODEL = os.environ.get("AGENT_MODEL", "qwen3.5:4b")
THINK = False  # True: the model writes its reasoning first, which is slower
CONTEXT_WINDOW = 8192  # in tokens

FOLDER = Path(__file__).parent / "files"
MAX_STEPS = 10
OUTPUT = "reminders.txt"
CHECK = "--no-check" not in sys.argv
files_read = set()

CHATBOT = "You are a chatbot for an accountant. You have no tools and no access to files. Never invent data."
INSTRUCTIONS = "You help an accountant. Use your tools to work with the files of the folder. Never invent data."
GOAL = (
    "Find the unpaid invoices that are more than 30 days late, "
    f"and write one short reminder for each customer in {OUTPUT}."
)


# --- The tools: ordinary functions, run by this program and never by the model ---

def list_files():
    return "\n".join(sorted(path.name for path in FOLDER.iterdir()))


def read_file(name):
    content = safe_path(name).read_text(encoding="utf-8")
    files_read.add(name)
    return content


def write_file(name, content):
    unread = [path.name for path in sorted(FOLDER.iterdir()) if path.name not in files_read | {OUTPUT}]
    if CHECK and unread:  # check 1: the agent reads every file before it writes
        return f"Refused. Read these files first: {', '.join(unread)}."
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
    body = {"model": MODEL, "messages": messages, "tools": tools or [], "stream": False, "think": THINK,
            "options": {"num_ctx": CONTEXT_WINDOW}}
    request = urllib.request.Request(OLLAMA, json.dumps(body).encode(), {"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request) as response:
            answer = json.load(response)
    except urllib.error.HTTPError as error:
        sys.exit(f"Ollama refused the request: {error.read().decode()}")
    except urllib.error.URLError:
        sys.exit("Ollama does not answer. Open the Ollama application, then try again.")
    return answer["message"], answer["prompt_eval_count"], answer["eval_count"]


def run_tool(call):
    """Run one tool call. An error becomes a text, so that the model can read it and correct itself."""
    try:
        return TOOLS[call["function"]["name"]](**call["function"]["arguments"])
    except Exception as error:
        return f"Error: {error}"


def run_agent(goal):
    (FOLDER / OUTPUT).unlink(missing_ok=True)  # remove the result of the previous run
    messages = [{"role": "system", "content": INSTRUCTIONS}, {"role": "user", "content": goal}]
    for step in range(1, MAX_STEPS + 1):
        message, read, written = call_model(messages, DESCRIPTIONS)
        messages.append(message)
        print(f"\nStep {step}: {read} tokens read, {written} written", flush=True)
        if not message.get("tool_calls"):  # the model thinks that the work is done
            if CHECK and not (FOLDER / OUTPUT).exists():  # check 2: the file must exist
                print("  check: the file is missing, the agent continues")
                messages.append({"role": "user", "content": f"{OUTPUT} does not exist. Write it with the tool write_file."})
                continue
            return message["content"]
        for call in message["tool_calls"]:
            print(f"  action: {call['function']['name']} {str(call['function']['arguments'])[:70]}")
            result = run_tool(call)
            print(f"  result: {result[:70]!r}")
            messages.append({"role": "tool", "tool_name": call["function"]["name"], "content": result})
    return f"Stopped: the agent did not finish in {MAX_STEPS} steps."


def run_chatbot(request):
    message, read, written = call_model([{"role": "system", "content": CHATBOT}, {"role": "user", "content": request}])
    print(f"{read} tokens read, {written} written\n")
    return message["content"]


if __name__ == "__main__":
    print(run_chatbot(GOAL) if "--chatbot" in sys.argv else run_agent(GOAL))
