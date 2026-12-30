<p><img alt="AI news, 23 December 2026" src="../../../docs/images/ai-news/2026-12-23.svg" width="100%"></p>

# MV-JEPA shows that a change of view can block a world model

**2026-12-23** · Written on 2026-12-30 · [All the news](../../README.md)

Two researchers at Hosei University, in Japan, tested world models when the camera or the background changes. A recent model fails almost always. Their method,
MV-JEPA, does better, but it still fails in most trials.

## What changes

A **world model** predicts what happens after an action. We give it an image of the current situation and an image of the goal. It then looks for the actions that
lead from one to the other.

A **JEPA** (Joint Embedding Predictive Architecture) is one way to build this model. It compares the images with vectors that summarize them, and not pixel by pixel.

> For example, a robot must move a cube. The camera films the current situation from the left, but the image of the goal was taken from the right. The position of the
> cube can be the same, and the two images are still very different.

MV-JEPA learns from several views of the same scene at the same time. From each view, it must predict the vectors of all the views. It therefore learns what does
not depend on the camera or on the background.

The table gives the average success when the two images have different conditions, in three simulated tasks.

| Model | Success |
| --- | --- |
| LeWorldModel, a JEPA published in March 2026 | 1.2% |
| MV-JEPA | 28.6% |

## Why it matters

A good score in a test does not prove that a model works in another situation. A camera that moves by a few centimeters is common in a factory. We must therefore test a
model in the conditions where we will use it: see
[Training, test and use](../../../courses/01-0-what-is-ai/README.md#training-test-and-use).

The comparison also has a limit: LeWorldModel was trained with only one condition, while MV-JEPA saw both.

> [!NOTE]
> **To confirm**: the paper is a **preprint**, which other researchers have not reviewed yet. All the tests are simulations. The authors do not know if the method works with a
> view that is absent from the training.

## Sources

- [The paper on arXiv](https://arxiv.org/abs/2612.39254), checked on 2026-12-30
