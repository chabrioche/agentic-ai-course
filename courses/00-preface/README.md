<h1><img alt="Preface" src="../../docs/images/00-preface/header.svg" width="100%"></h1>

**How can AI help us to become better engineers?**

Before the first lesson, I want to share how I see these tools, and how I think we can work well with them. These are 
my personal convictions.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## A tool for engineers

These courses are about one type of AI: **large language models** (LLMs). An LLM is a program that learned from a very large amount of 
text, and that can read and write text or code. ChatGPT, Claude and Vibe (by Mistral AI) all use LLMs.

For an engineer, an LLM is a `tool`. It opens many opportunities to people who want to `build new skills`. We can ask it to 
explain a concept in several ways, explore a field that we do not know, or test an idea in an afternoon.

> For example, an engineer who has never designed a digital filter can ask why their filter removes a part of the useful signal. They can 
> then change one parameter, look at the new signal, and ask again. In one hour, they can learn more than by copying a finished program.

This works on one condition: we stay `curious and critical`. A curious person asks why the answer is correct. A critical person 
checks if it is.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## Being fast is not being efficient

An LLM can produce a report or a program in a few seconds. It is tempting to measure our work by this speed. For me, being 
efficient means three things:

- the work is `clean`;
- it is delivered `on time`;
- above all, we `master its content`.

The third point matters because our work continues after the delivery. Other people may use it. They will ask us questions, 
report problems, and need our support.

> For example, a colleague uses our program to analyze the vibrations of a machine, and gets a strange result. If we understand each 
> step of the calculation, we can find the cause. If we only copied the code, we have to start by understanding our own work.

### Learning before being efficient

Nobody is efficient from the first day. We first need to learn, and to `make mistakes`. An LLM can give us the solution before we have looked for 
it. It is therefore useful to search on our own first. The time spent on an error is part of the learning.

Above all, we try to understand each subject `in depth`. A **black box** is a system that we use without knowing what happens inside. I invite you to 
refuse black boxes: open the code, read the documentation, and ask how each part works. 

This also applies to the LLM itself. Even researchers cannot explain everything that happens inside it. However, we can understand how it is built, 
how it is trained, and why it makes errors. These courses are here for that.

### Knowing our own limits

Being efficient also means `taking care of ourselves`, to have energy for the many projects that come next.

AI can give a feeling of intense productivity. We start more tasks, and we follow several of them at the same time. Very 
quickly, we can lose control of what we are doing.

> For example, two researchers of UC Berkeley studied a technology company of 200 people for eight months. With AI, the employees worked faster. 
> They also took on more tasks and worked during more hours of the day, often without being asked 
> ([University of California, 2026](https://www.universityofcalifornia.edu/index%2Ephp/news/ai-promised-free-workers-time-uc-berkeley-haas-researchers-found-opposite)).
> This is one company, and the research is still in progress.

An LLM can produce more than we can read, check and understand. The right pace is therefore `our own capacity`, and not the speed of the tool. I 
recommend never going beyond it. When we can no longer explain what we are delivering, it is time to slow down.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## Knowing what we use

These tools are very powerful, but they have an impact on the environment and on security. More than ever, it is important 
to know what we are talking about.

### Choosing our tools

New tools and big announcements arrive every week. A critical mind is useful here too: who is speaking, what do they sell, and did 
anyone else verify the result? The most popular tool is not always the one that we need, and sometimes we do not need an LLM at all.

We also look at what a tool can do on our computer. Some tools can read our files or run commands, so we choose what they can access.

### Where the data goes

When we use an LLM, our text is processed on a computer somewhere. The diagram shows the two main cases.

<div align="center">

![Two ways to use an LLM. Local: our text goes to a model on our own computer, and the data stays with us. Online: our text goes to a model in a data center, and the data goes to a provider](../../docs/images/00-preface/where-data-goes.svg#gh-light-mode-only)
![Two ways to use an LLM. Local: our text goes to a model on our own computer, and the data stays with us. Online: our text goes to a model in a data center, and the data goes to a provider](../../docs/images/00-preface/where-data-goes-dark.svg#gh-dark-mode-only)

</div>

- **Local**: the model runs on our own computer. This is called **local inference**, because inference is the use of a trained model. The model does not need to 
  send our text to anyone, but our computer limits the size of the model.
- **Online**: the model runs in a **data center**, a building that contains many servers, with their electricity and their cooling. We can use 
  larger models, but our text goes to a company.

In the online case, a few questions help us to choose:

1. Who controls the data center, and in which country is it?
2. Which laws apply to the company that runs it?
3. What do the terms of use say: is our text stored, and is it used to train a model?

The country of the data center does not answer everything. A company from outside the European Union can have servers in Europe and still have to follow 
the laws of its own country. For the most sensitive data, the CNIL, the French data protection authority, therefore recommends a provider that 
follows only European law ([CNIL, 2024](https://www.cnil.fr/fr/cloud-les-risques-dune-certification-europeenne-permettant-lacces-des-autorites-etrangeres)).

### The laws that protect us

In the European Union, the **GDPR** (RGPD in French) protects `personal data`: any information about a person who can be identified. For 
example, this data can leave the European Union only if it stays sufficiently protected
([CNIL](https://www.cnil.fr/fr/transferts-de-donnees-hors-ue-le-cadre-general-prevu-par-le-rgpd)).

In France, a law has protected this data since 1978: the `loi Informatique et Libertés`. Today, it works together with the GDPR, and the CNIL checks that both are 
respected. Its first article begins with a sentence that is still useful for AI: "Information technology should be at the service of 
every citizen" ([CNIL](https://cnil.fr/fr/le-cadre-national/la-loi-informatique-et-libertes), our translation).

These laws give us rights as citizens, and responsibilities when our projects use the data of other people.

### The cost for the environment

A data center uses electricity, and often water to cool its servers. Building the machines also has an impact.

> For example, Arcep, a French public authority, follows close to 160 data centers in France. In 2024, their operators used 12% more electricity than in 2023, 
> and withdrew 575,000 cubic meters of water ([Arcep, 2026](https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/impact-environnemental/enquete-annuelle-pour-un-numerique-soutenable-edition-2026.html)).
> These data centers serve many digital services, and not only AI.

We do not have to stop using these tools. We can choose when an LLM is useful, and take a smaller model when it is enough.

The [last lesson](../09-recommendations/README.md) comes back to these subjects, with habits for work: checking a result, protecting data, and controlling the cost.

I hope that these courses will help you to understand these tools, to use them with confidence, and to keep the pleasure of learning.

Pierre Chabriel

**Start with the first lesson:** [What is AI?](../01-0-what-is-ai/README.md)

## Sources

- [AI promised to free up workers' time, by the University of California](https://www.universityofcalifornia.edu/index%2Ephp/news/ai-promised-free-workers-time-uc-berkeley-haas-researchers-found-opposite), checked on 2026-12-30
- [Cloud and access by foreign authorities, by the CNIL](https://www.cnil.fr/fr/cloud-les-risques-dune-certification-europeenne-permettant-lacces-des-autorites-etrangeres), in French, checked on 2026-12-30
- [Transfers of data outside the European Union, by the CNIL](https://www.cnil.fr/fr/transferts-de-donnees-hors-ue-le-cadre-general-prevu-par-le-rgpd), in French, checked on 2026-12-30
- [Loi Informatique et Libertés, by the CNIL](https://cnil.fr/fr/le-cadre-national/la-loi-informatique-et-libertes), in French, checked on 2026-12-30
- [Annual survey on sustainable digital technology, by Arcep](https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/impact-environnemental/enquete-annuelle-pour-un-numerique-soutenable-edition-2026.html), in French, checked on 2026-12-30
