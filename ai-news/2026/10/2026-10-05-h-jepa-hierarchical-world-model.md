<p><img alt="AI news, 5 October 2026" src="../../../docs/images/ai-news/2026-10-05.svg" width="100%"></p>

# H-JEPA, a world model that plans at several time scales

**2026-10-05** · Written on 2026-12-30 · [All the news](../../README.md)

Researchers from AMI Labs, the company of Yann LeCun, and three research institutions published H-JEPA. This model divides a long task into intermediate goals. The
code and the trained models can be downloaded.

## What changes

A **world model** predicts what happens after an action. A robot can use it to compare several actions before it moves.

A **JEPA** (Joint Embedding Predictive Architecture) can be used as a world model. It does not predict the pixels of the next image. It predicts a vector that
summarizes this image, so it can ignore details that are impossible to predict.

H-JEPA puts several of these models one above the other:

1. **Top level**: it predicts far ahead, with few details, and chooses intermediate goals.
2. **Lower levels**: each one plans how to reach the goal that the level above gives.
3. **Lowest level**: it chooses the actions of the robot.

> For example, in a simulated maze, a robot with four legs must reach a goal. The top level keeps the position of the robot and loses the details of
> its legs.

In this maze, a model with one level succeeds in 18% of the trials. H-JEPA succeeds in 73% with three levels, and it needs fewer calculations to plan.

## Why it matters

An LLM predicts the next token of a text. A JEPA shows another way to learn: it predicts a representation of what it sees. Both use
[self-supervised learning](../../../courses/01-0-what-is-ai/README.md#four-ways-to-learn), where the data itself contains the answer.

More levels are not always better. In the same maze, the result decreases to 63% with four levels. In a task where the robot pushes an object, the version with three
levels also gives poor results.

> [!NOTE]
> **To confirm**: the results come from the authors, and the paper is a **preprint**: a paper that other researchers have not reviewed yet. The success rates come from
> simulations. The authors also used videos of real robots, but the model did not control a real robot.

## Sources

- [The paper on arXiv](https://arxiv.org/abs/2610.06805), checked on 2026-12-30
- [Presentation of H-JEPA, by its authors](https://h-jepa.com), checked on 2026-12-30
- [The trained models, on Hugging Face](https://huggingface.co/jepa-world-models/h-jepa), checked on 2026-12-30
