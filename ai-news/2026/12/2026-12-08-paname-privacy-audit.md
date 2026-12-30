<p><img alt="AI news, 8 December 2026" src="../../../docs/images/ai-news/2026-12-08.svg" width="100%"></p>

# PANAME, a tool to test if a model memorized personal data

**2026-12-08** · Written on 2026-12-30 · [All the news](../../README.md)

The CNIL, the French data protection authority, published the first version of PANAME with three partners. This open-source tool tests if an AI model memorized personal
data.

## What changes

During its training, a model can memorize some parts of its data. Someone can then try to make the model repeat them, for example a name with a phone number.
This is called an **extraction attack**.

PANAME runs these attacks in a controlled way, to measure the risk:

1. connect to the model, on our own machine or through an API (a service that our programs can call);
2. prepare the data for the test;
3. run the extraction method;
4. calculate the level of risk;
5. write a report.

The CNIL made the tool with three public organizations:

- Inria, a research institute;
- the PEReN, a State service that studies digital platforms;
- the ANSSI, the national agency for cybersecurity.

## Why it matters

If a model contains personal data, the European data protection law (GDPR) can apply to the model itself. With a common tool, companies, researchers and
authorities can measure this risk in the same way.

This is mainly useful when we train a model, or continue its training on our own data. When we only use a model, the first question is
[which data we can send](../../../courses/09-recommendations/README.md#the-data-that-we-can-send).

> [!NOTE]
> **Limit**: if the test finds nothing, this does not prove that the model is safe. The authors of the tool say it themselves.

## Sources

- [PANAME, by the CNIL (in French)](https://www.cnil.fr/fr/paname), checked on 2026-12-30
- [Code of PANAME](https://github.com/paname-lib), checked on 2026-12-30
