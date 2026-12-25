<div align="center">

# Agentic AI Course

**Learn to use LLMs at work, and understand how they work.**

<img alt="Topic: LLMs" src="docs/images/badges/topic-llms.svg">
<img alt="Topic: Agents" src="docs/images/badges/topic-agents.svg">
<img alt="Topic: AI at work" src="docs/images/badges/topic-ai-at-work.svg">

**Learn more with**

<a href="https://academy.claude.com/"><img alt="Claude Academy" src="docs/images/badges/claude-academy.svg"></a>
<a href="https://academy.openai.com/pages/courses"><img alt="OpenAI Academy" src="docs/images/badges/openai-academy.svg"></a>
<a href="https://huggingface.co/learn"><img alt="Hugging Face Learn" src="docs/images/badges/hugging-face-learn.svg"></a><br>
<a href="https://www.skills.google/"><img alt="Google Skills" src="docs/images/badges/google-skills.svg"></a>
<a href="https://www.boot.dev/courses/learn-ai-coding"><img alt="AI Coding with OpenCode, by Boot.dev" src="docs/images/badges/opencode-course.svg"></a>
<a href="https://www.deeplearning.ai/courses/"><img alt="DeepLearning.AI" src="docs/images/badges/deeplearning-ai.svg"></a>

</div>

Large language models are now part of many jobs, but it is not always easy to know where to start.
This repository gathers learning materials to help you:

- **Use LLMs in a company**, for real tasks and with good habits.
- **Build general knowledge** about LLMs, agents and the ideas around them.

> [!WARNING]
> These courses are based on what the developer community shares and discusses. They are not an
> official reference. LLM tools change very quickly, so some content may be out of date when you
> read it. Always check the official documentation of the tools you use.

## Topics

1. [**LLMs**](courses/01-what-is-an-llm/README.md): what is an LLM, and how does it work?
2. **Prompts and context**: how do you ask clearly, and what information should you give the model?
3. **Limits and reliability**: why do LLMs make things up, and how do you check their answers?
4. **Closed-source and open-source models**: what is the difference, and who are the main players?
5. **Costs and model choice**: what are tokens, what do they cost, and when is a small model enough?
6. **RAG**: how can an LLM answer from your company's documents?
7. **Tools and MCP**: how can a model act on files, APIs and other software?
8. **Agents and skills**: what is an agent, and what is a skill?
9. **Agentic harnesses**: what is a harness, and why use one?
10. **Evaluation**: how do you know that an agent really works?
11. **Security and privacy**: what data should you not share, what is prompt injection, and what do
    the GDPR and the EU AI Act say?

## What you will find

Each topic has its own folder in [`courses/`](courses), with the same content:

- **`README.md`**: the lesson, which you can read directly on GitHub.
- **`slides/`**: the slides.
- **`handout.pdf`**: the lesson as a PDF, to print or read offline.
- **`code/`**: ready-to-use code, when the topic needs it.
- **`lab/`**: hands-on work, with instructions (also as a PDF), files to start from and a solution.

The first lesson is ready. Its lab and the other topics are being prepared.

## How the courses are made

The courses are written with the help of [Claude Code](https://claude.com/product/claude-code). Its
instructions are in this repository too, as a real example of a small harness: the rules are in
[`CLAUDE.md`](CLAUDE.md), the skills in [`.claude/skills/`](.claude/skills), the models for
lessons, slides and labs in [`templates/`](templates), and the visual style in [`design/`](design).
