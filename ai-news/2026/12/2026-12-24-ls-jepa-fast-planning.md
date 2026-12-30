<p><img alt="AI news, 24 December 2026" src="../../../docs/images/ai-news/2026-12-24.svg" width="100%"></p>

# LS-JEPA plans an action in about 11 milliseconds

**2026-12-24** · Written on 2026-12-30 · [All the news](../../README.md)

Two researchers published LS-JEPA, a world model that learns short and long movements together. Its authors announce 98.9% success on average in four tests, with a very
short planning time.

## What changes

A **world model** predicts what happens after an action. A **JEPA** (Joint Embedding Predictive Architecture) is a type of model that makes this prediction on vectors that summarize the
images, and not on the pixels.

To plan with such a model, a common method is to try many sequences of actions in the model, then keep the best one. This takes time: about
1 second per plan for LeWorldModel, a JEPA published in March 2026. The computers can be different, so we cannot compare the two times exactly.

LS-JEPA also learns the opposite question: which actions lead from this situation to that one? It can then propose a sequence directly:

1. **Propose**: the model gives a sequence of actions toward the goal.
2. **Observe**: it receives a new image of the situation.
3. **Correct**: it adjusts the next action with this image.

The table gives the success rates that the authors announce.

| Test | Task | Success |
| --- | --- | --- |
| Push-T | Push an object in the shape of a T to a position | 96.00% |
| OGBench-Cube | Move a cube with a robot arm | 100.00% |
| Reacher | Reach a point with an arm | 99.67% |
| Two-Room | Go from one room to another | 100.00% |

## Why it matters

The planning time decides if a robot can react. With 11 milliseconds per decision, a system could plan about 90 times per second, if we count only this calculation. An
engineer must therefore compare two numbers: the success rate and the time.

A score near 100% also says something about the test: these four tasks are simple. It does not mean that the model can control a robot in a factory.

> [!NOTE]
> **To confirm**: this note uses the summary of the paper, which does not say on which computer the time was measured. The paper is a **preprint**: other researchers have not
> reviewed it yet.

## Sources

- [The paper on arXiv](https://arxiv.org/abs/2612.40732), summary checked on 2026-12-30
- [LeWorldModel, by its authors](https://le-wm.github.io/), checked on 2026-12-30
