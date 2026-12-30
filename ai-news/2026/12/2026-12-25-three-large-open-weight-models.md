<p><img alt="AI news, 25 December 2026" src="../../../docs/images/ai-news/2026-12-25.svg" width="100%"></p>

# Three large open-weight models

**2026-12-25** · Written on 2026-12-30 · [All the news](../../README.md)

Between 23 and 25 December 2026, three Chinese companies published the parameters of a new large language model (LLM). Anyone can download
them, but they are too large for a personal computer.

## What changes

These models are **open-weight**: we can download their parameters, and run them on our own hardware. The table compares them. The size is the
size of the files to download.

| Model | Company | Published | Parameters | Size | License |
| --- | --- | --- | --- | --- | --- |
| GLM-5.4 | Z.ai | 23 December | 754 billion | 780 GB | Own license |
| Hy4.1-flash | Tencent | 24 December | 220 billion | 441 GB | Own license |
| Ling-3.3-flash | InclusionAI (Ant Group) | 25 December | 560 billion | 567 GB | MIT |

Two of them say how many parameters they use for each token: 12 billion for Hy4.1-flash, and 25 billion for Ling-3.3-flash. This reduces the
calculations, but all the parameters must still be loaded in memory.

The licenses are different. MIT is a common license with very few conditions. The licenses of Z.ai and Tencent allow commercial use, but they add
conditions for large companies that sell access to the model.

## Why it matters

An open-weight model gives a company more control: its data can stay on its own servers. However, "open" does not mean "small" or "free". For
Ling-3.3-flash, the documentation recommends 8 server GPUs with about 141 GB of memory each.

For a personal computer, a much smaller model is necessary. The lesson
[Run and choose an LLM](../../../courses/01-2-run-and-choose-an-llm/README.md#the-memory-that-a-model-needs) explains how to calculate the memory.

> [!NOTE]
> **To confirm**: this note does not compare the quality of the models. Their results come from the companies that made them.

## Sources

- [GLM-5.4, by Z.ai](https://huggingface.co/zai-org/GLM-5.4), checked on 2026-12-30
- [Hy4.1-flash, by Tencent](https://huggingface.co/tencent/Hy4.1-flash), checked on 2026-12-30
- [Ling-3.3-flash, by InclusionAI](https://huggingface.co/inclusionAI/Ling-3.3-flash), checked on 2026-12-30
