<p><img alt="AI news, 20 May 2026" src="../../../docs/images/ai-news/2026-05-20.svg" width="100%"></p>

# An OpenAI model disproves a conjecture from 1946

**2026-05-20** · Written on 2026-12-30 · [All the news](../../README.md)

An internal model of OpenAI showed that a conjecture of the mathematician Paul Erdős is false. External mathematicians checked the proof.

## What changes

A **conjecture** is a statement that mathematicians believe to be true, but that nobody has proved. This one starts with a simple question: if we place
a number of points on a plane, how many pairs of points can be at a distance of exactly 1?

> For example, four points can form a square with sides of length 1. The four sides give four pairs. The two diagonals are longer, so they do not
> count.

For a large number of points, the best known arrangements were similar to a square grid. In 1946, Erdős proposed that no arrangement could do much better. The model
found a family of arrangements that does better, and the advantage grows with the number of points. It used tools from another field, the theory
of numbers.

## Why it matters

The model was a general reasoning model, not a program made for this problem. It connected two fields that specialists had not connected for this
question.

People still had an important role. They chose the problems, checked the proof, and wrote a paper to explain it. One of them, Will Sawin, also made the
result more precise.

This is a good example of a useful way to work with an LLM: the model proposes, and experts check. See
[How do you check the result?](../../../courses/09-recommendations/README.md#how-do-you-check-the-result)

> [!NOTE]
> **Limit**: the problem is not completely solved. We know that the grid is not the best arrangement, but we do not know the exact maximum. The model is not
> public, and this note uses the announcement of OpenAI, which also describes the external check.

## Sources

- [An OpenAI model has disproved a central conjecture in discrete geometry, by OpenAI](https://openai.com/index/model-disproves-discrete-geometry-conjecture/), checked on 2026-12-30
