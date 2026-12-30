<p><img alt="AI news, 21 December 2026" src="../../../docs/images/ai-news/2026-12-21.svg" width="100%"></p>

# France warns about cyberattacks with AI agents

**2026-12-21** · Written on 2026-12-30 · [All the news](../../README.md)

The French State published a warning about attackers who use AI agents. It asks every organization to apply basic protections immediately.

## What changes

The warning comes from the C4, a group of five French public services for cybersecurity and defense, which includes the national agency ANSSI.

An **agent** is a program in which an LLM chooses actions and uses tools to reach a goal. The C4 describes **offensive agentic environments**: platforms that combine
LLMs with attack tools. They search for a weakness, enter a system, then move to other machines, with little human help. Security teams use the same
platforms to test their own systems.

According to the C4, these platforms have two effects:

- **Less skill is necessary**: people who are not experts can launch large attacks.
- **Attacks are faster**: for one vulnerability called NemesIIS, the correction was published on 8 December at 19:00. The first attempts to use the
  vulnerability came at 8:30 the next morning.

The C4 asks organizations to:

1. be able to disconnect any system from the internet without delay;
2. install critical security updates faster;
3. remove from the internet what does not need to be there, or protect it;
4. limit the access of each user;
5. use **multi-factor authentication**, which asks for a second proof of identity after the password;
6. monitor the network and the applications, to detect unusual activity;
7. prepare the organization to work during an interruption.

## Why it matters

These protections are not new. What changes is the time that we have to react: hours, and not weeks. This also concerns a small project, such as a student
server that is open on the internet.

When we build an agent, we apply the same idea and give it only the access that it needs: see
[Limiting what an agent can do](../../../courses/09-recommendations/README.md#limiting-what-an-agent-can-do).

> [!NOTE]
> **To confirm**: the C4 says that several incidents happened in France and that these attacks increased in 2026, but it gives no numbers. It also says
> that the technical signs alone do not prove that an attacker used such a platform.

## Sources

- [Menace associée aux environnements agentiques offensifs et recommandations, by the C4 (in French)](https://cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-011/), checked on 2026-12-30
- [The full document, in PDF (in French)](https://www.cert.cyber.gouv.fr/uploads/CERTFR-2026-CTI-011.pdf), checked on 2026-12-30
