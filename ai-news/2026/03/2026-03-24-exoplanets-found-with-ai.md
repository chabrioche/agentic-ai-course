<p><img alt="AI news, 24 March 2026" src="../../../docs/images/ai-news/2026-03-24.svg" width="100%"></p>

# AI validates 118 planets in the data of a telescope

**2026-03-24** · Written on 2026-12-30 · [All the news](../../README.md)

Astronomers at the University of Warwick, in the United Kingdom, used machine learning to validate 118 planets outside our solar system. Among them, 31 were
detected for the first time.

## What changes

The space telescope TESS, of NASA, measures the light of stars over time. When a planet passes in front of its star, the light decreases a little, then comes back. This is a
problem of **signal processing**: we look for a small pattern that repeats in a noisy signal.

Many other events look like a planet, for example two stars that turn around each other. The tool of the team, called RAVEN, works in three steps:

1. **Detect**: a classic algorithm looks for dips in the light that repeat.
2. **Sort**: machine learning models, trained on simulated examples, separate the planets from the false signals.
3. **Validate**: a statistical calculation keeps only the most certain cases.

The team analyzed more than 2.2 million stars. It also gives a list of more than 2,000 other candidates, and about 1,000 of them are new. The results are
published in the *Monthly Notices of the Royal Astronomical Society*.

## Why it matters

This example uses several methods together: a classic algorithm, machine learning and statistics. An LLM is not necessary. The lesson
[What is AI?](../../../courses/01-0-what-is-ai/README.md#when-another-type-of-ai-is-better) explains how to choose the type of AI for a task.

It also shows the value of simulated data. When we have few real examples, we can train a model on simulations, if they are close to reality.

> [!NOTE]
> **Limit**: "validated" means that a planet is by far the most probable explanation of the signal. The other 2,000 candidates are not validated. The study covers only
> planets that go around their star in less than 16 days.

## Sources

- [AI approach uncovers dozens of hidden planets, by the University of Warwick](https://warwick.ac.uk/news/pressreleases/ai-approach-uncovers-dozens-of-hidden-planets/), checked on 2026-12-30
- [The paper on arXiv](https://arxiv.org/abs/2603.22597v2), checked on 2026-12-30
- [Press release with the references of the journal, on EurekAlert](https://www.eurekalert.org/news-releases/1120862), checked on 2026-12-30
