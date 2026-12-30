<p><img alt="AI news, 21 December 2026" src="../../../docs/images/ai-news/2026-12-21.svg" width="100%"></p>

# GP-JEPA predicts medical signals and measures its uncertainty

**2026-12-21** · Written on 2026-12-30 · [All the news](../../README.md)

Two researchers published GP-JEPA, a model that predicts how the signals of a patient change, and how uncertain each prediction is. The first results are mixed.

## What changes

A **JEPA** (Joint Embedding Predictive Architecture) learns to predict a vector that summarizes the data, and not the data itself. Many JEPA models use images or
videos. This one uses signals from the monitoring of patients, such as the heart rate.

These signals are difficult for two reasons: they contain noise, and they show only a part of the state of the patient. One predicted value is therefore not enough.

GP-JEPA uses **Gaussian processes**, a statistical method that gives a prediction with its uncertainty. The model keeps this uncertainty in all its steps, from the
measurement to the prediction.

> For example, a prediction of 80 beats per minute, plus or minus 2, is more useful than 80 alone. With plus or minus 30, we know that we must not trust it.

The authors tested it on data from children in hospital and from patients during surgery. The prediction of the heart rate is better than with their two methods of
comparison. For the other signals, the results are mixed.

## Why it matters

A model that says when it is not sure is easier to use in a real system: below a certain confidence, a person can check. This idea applies to all signals, such as the
vibration of a motor.

It is also an example of a [specialized model](../../../courses/01-0-what-is-ai/README.md#when-another-type-of-ai-is-better) for a signal. An LLM is not
necessary.

> [!NOTE]
> **To confirm**: this note uses the summary of the paper, and not its detailed results. The paper is a **preprint**: other researchers have not reviewed it yet. The authors
> say that their tests do not measure the performance in a hospital.

## Sources

- [The paper on arXiv](https://arxiv.org/abs/2612.36031), summary checked on 2026-12-30
