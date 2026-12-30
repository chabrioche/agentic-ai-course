<p><img alt="AI news, 25 December 2026" src="../../../docs/images/ai-news/2026-12-25.svg" width="100%"></p>

# OpenAI announces a proof of the Birch and Swinnerton-Dyer conjecture

**2026-12-25** · Written on 2026-12-30 · [All the news](../../README.md)

OpenAI published a proof of the Birch and Swinnerton-Dyer conjecture, written by one of its internal models. Software checks accept the proof, but
mathematicians have not reviewed the papers yet.

## What changes

A **conjecture** is a statement that mathematicians believe to be true, but that nobody has proved. This one is about **elliptic curves**, which are
curves with an equation such as y² = x³ − x. It links the number of solutions of the equation, in fractions, to the behavior of a function built from the
curve. It is one of the seven Millennium Prize Problems of the Clay Mathematics Institute.

OpenAI published its results in two steps:

1. **19 December**: the first part of the conjecture, called the weak form, for elliptic curves.
2. **25 December**: the complete formula, called the strong form, for elliptic curves and for a larger family of objects.

OpenAI also wrote the main results in **Lean**, a language in which a program can check each step of a proof. Andrew Sutherland, a mathematician at MIT,
repeated these checks on separate computers. The first part passed on 20 December. The second part passed by 29 December, after small corrections
by the authors to some files.

## Why it matters

A model can now propose a proof for a famous open problem. The important question becomes the check. Lean confirms that a proof is
logically correct for the statement written in the code. It does not explain the proof, and people must still confirm that this statement is the
right one.

An LLM can also write a false proof with confidence. This is why each type of result needs its own check: see
[Recommendations](../../../courses/09-recommendations/README.md#a-check-for-each-type-of-result).

> [!NOTE]
> **To confirm**: on 30 December 2026, we found no review of the papers by independent mathematicians. OpenAI itself describes its manuscripts as "raw research
> data", and says that some results without a Lean proof could have issues. The Clay Institute has not accepted the proof, and calls its own
> evaluation "unhurried".

## Sources

- [History of the results, by OpenAI](https://github.com/openai/math/blob/main/history.md), checked on 2026-12-30
- [Checks of the first part, by Andrew Sutherland (MIT)](https://math.mit.edu/~drew/openai-bsd/), checked on 2026-12-30
- [Checks of the second part, by Andrew Sutherland (MIT)](https://math.mit.edu/~drew/full-bsd/), checked on 2026-12-30
- [Millennium Prize Problems update, by the Clay Mathematics Institute](https://www.claymath.org/news/millennium-prize-problems-update/), checked on 2026-12-30
