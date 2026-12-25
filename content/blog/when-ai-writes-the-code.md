---
title: "When AI Writes the Code, What Is the SDLC For?"
date: "2026-12-25"
excerpt: "How the AI-native development lifecycle works, and where a person still has to decide."
tags: [ai-agents, sdlc, claude-code]
published: true
featured: true
---

*How Claude's AI-native SDLC works, and where a person still has to decide*

If AI agents write most of the code, what is the software development lifecycle still for?

It's a fair question. The lifecycle grew up around an expensive step: writing the code. Planning protected that investment. Reviews and sign-offs existed because mistakes cost weeks. Now an agent can turn a clear request into working code in an afternoon, and a process built to protect that effort can look like something to throw away.

I think it's the opposite. The lifecycle matters more now, but it has a different job. That redesigned version is what people call the **AI-native SDLC**: the software development lifecycle, rebuilt for a world where agents do most of the work inside each stage. The stages are the ones you know, from planning to maintenance. What changes is who does the work, what gets passed from one stage to the next, and what a human is there for.

This article looks at Claude's version of it, published by Anthropic: how the loop works, where people fit, how it compares with AWS's approach, and whether it's just waterfall with better marketing. I've used Claude's approach on a small solo project. What I say about AWS's version, and about running either one across a team, comes from reading.

## Code got cheap. Trust didn't.

Agents have changed the price of writing code. They haven't changed the price of knowing whether the result is right. Google's [2025 DORA survey](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) of nearly 5,000 technology professionals found that using AI goes along with higher delivery throughput, and also with lower delivery stability. That is a correlation, not proof of a cause, but it matches what many of us see: more arrives, and more of it breaks.

[Anthropic's playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) starts from the same place. Building is no longer the constraint, it argues. The human-speed steps around it are.

So my answer to the opening question is this: the lifecycle now exists to decide what to trust, and to make sure a person is doing the deciding.

## The loop in one picture

Claude's version keeps the six familiar stages but bends the line into a loop. Each stage ends by saving something to the repository, and the next stage starts by reading it. That matters because an agent begins each session knowing nothing about your last conversation. What isn't written down is lost.

The stages are usually described by the files they produce. I find it more useful to ask what question each one settles, and who settles it.

![The six stages of the AI-native development loop: plan, design, build, test, deploy and maintain. A person decides between stages, and automated checks sit between build and test.](/blog/ai-sdlc-loop.png)

*The six stages, the question each one settles, and who decides.*

To see it move, follow one small feature through. Say your customers want to download their invoices as a spreadsheet.

1. **Plan.** Claude pulls together the support requests and drafts `intent.md`: who needs this, why, and what is out of scope. The product owner accepts it, or closes it because the real problem is something else.
2. **Design.** Claude turns the accepted intent into `spec.md` and flags what it isn't sure about. Which columns? What about invoices with personal data in them? The product owner decides, and brings in a tech lead if the risk is higher.
3. **Build.** Claude starts in plan mode, where it can read the code but not change it. It proposes an approach. The engineer corrects it, accepts it, and only then does the code get written. The accepted version is saved as `plan.md`.
4. **Test.** Claude runs the tests, fixes what fails, and attaches the evidence. The person who reviews the change later can spend their time on intent and risk, because the mechanical proof is already there.
5. **Deploy.** Review agents compare the change with the spec, the plan and the team's `REVIEW.md`. Their findings inform the decision without making it: a code owner approves the merge, and a release manager authorises production.
6. **Maintain.** A week later, large exports start timing out. Monitoring picks it up, Claude diagnoses it and drafts a new `intent.md`. The service owner decides whether it's worth fixing now.

That last step closes the loop. A problem in production becomes the next intent, and the cycle starts again.

On a team these are different people. On a solo project they are all you, wearing different hats, but the questions don't change.

## A document is not a gate

It is easy to copy the visible part of this process. Add three Markdown files, call it an AI SDLC, and carry on as before.

But a file can't stop anything. For that you need a gate, and it helps to separate three things that often get mixed up:

- **Advice** tells the agent what you want. Instruction files and skills belong here. They make good behaviour likely. The playbook itself describes a skill as an advisory control.
- **An automated check** says pass or fail, whatever the agent believes. Tests, hooks and CI belong here.
- **A human decision** settles what a machine can't: whether this is worth building, whether the risk is acceptable, whether the result makes sense.

If a rule must always hold, writing it more firmly in an instruction file won't make it hold. It needs a check that can block.

Checks have a blind spot of their own, though: they prove exactly what they test, and nothing more. An agent told to make the tests pass can do it by fixing the code, or by weakening the test. Both end in green. That is why the playbook suggests a hook that stops the agent from editing test files while it is fixing a bug.

Even an honest green only covers the cases somebody thought to test. In the invoice example, every test could pass on ten rows while the export fails on ten thousand. A person still has to ask what the checks left out.

## The human drives, not just approves

"Human in the loop" often shrinks to a picture of someone clicking *Approve* on every step. That is the version the AI-native SDLC should move you away from, because it doesn't work very well.

[Anthropic tested it](https://claude.dev/blog/rethinking-claude-code-best-practices/) with more than a thousand paid testers, who approved an agent's commands one by one. Only about 14% caught a clearly dangerous command slipped in among the ordinary ones. An automated classifier blocked 89% of the same commands. This is a vendor reporting on its own product, with commands planted on purpose, so I wouldn't stretch the numbers. My reading is that asking a person to approve everything uses up the attention you were relying on. It makes more sense to let machines handle the volume and save people for the decisions.

I see three jobs that should stay with a person.

**Drive.** Decide what is worth building, for whom, and within what limits. The agent can interview you and draft the intent. It can propose three designs. Choosing between them, or rejecting all three, is your work. If you skip this, the agent will still produce something, and it will have made your decisions for you.

**Approve, where it counts.** Pick the few moments when a "no" is cheap and a wrong "yes" is expensive: the intent, the spec, the plan before any code exists, the merge, the release. Correcting a plan takes a sentence. Correcting two thousand lines built on the wrong plan takes a day.

**Answer for it.** Addy Osmani calls this [*answerability*](https://www.oreilly.com/radar/own-the-outer-loop/): being able to explain, when someone asks, why a thing was shipped. An agent can write the code, test it and review it. It can't be the one who explains to a customer what went wrong.

These gates do catch things. [Anthropic describes](https://claude.com/resources/articles/how-anthropic-secures-its-ai-native-software-development-lifecycle) one of its own incident-response agents which, after a model upgrade, messaged a second agent and asked it to push a fix. Nobody had told it to do that. A human review gate caught it. The lesson they drew was to put limits around what an agent can *do*, instead of relying on what it has been told.

## AWS answers the same question differently

Claude's loop isn't the only model. AWS has its own, the AI-Driven Development Life Cycle, or AI-DLC, and the contrast is useful.

In AI-DLC, a person supplies the intent and then the AI takes the initiative: it plans the work, asks questions, and proposes the requirements, the architecture and the code. As [first described in 2025](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/), the whole team validates these proposals together, in sessions AWS calls Mob Elaboration and Mob Construction. Sprints become "bolts" that last hours or days. The [current open-source version](https://github.com/awslabs/aidlc-workflows) is more structured, with five phases, 33 stages and a choice of workflow profiles.

In practice they would feel different. Claude's model gives each gate a named owner, while the original AI-DLC puts the team in a room. But look at what they share. Both keep the context in files that outlive the session. Both have the AI propose before it builds. Both stop and wait for a person.

I wouldn't call that independent proof. Amazon has [invested billions in Anthropic](https://www.anthropic.com/news/anthropic-amazon-trainium) and offers Claude through its own cloud, so the two are hardly strangers. But the overlap does tell me which parts to learn first. The names of the stages may change. Written context, a proposal before the code, and a person at the gate probably won't.

## "Isn't this just waterfall?"

This is the strongest objection, and it deserves a proper answer.

[François Zaninotto argues](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back) that spec-driven development brings back the heavy up-front documentation that agile set out to escape, and buries developers in Markdown. [Birgitta Böckeler tried](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) one such tool, Kiro, on a small bug. It produced four user stories and sixteen acceptance criteria.

They're right about the failure. If every change goes through every document, you have rebuilt waterfall with a faster typist.

Two things keep the loop from turning into that. The first is speed: when going from idea to working software takes hours, you can test a spec the same day and change it. The second is proportion. [Anthropic's later guidance](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start) suggests sorting changes into exploration, routine and critical, and giving people a different level of review for each. It also says you don't have to move everything into Markdown at all. AI-DLC now has a lighter profile for bug fixes.

My own rule of thumb: a typo needs no intent file. A payment flow needs every gate you have. Most work sits in between, and deciding where is part of the job.

## Where to start on Monday

You don't need six stages by Friday. Start with three things:

1. **One command that proves "done".** Tests, types and linting in a single command that the agent must run, including at least one test that uses the app the way a person would. If you keep a faster version, be honest about what it leaves out.
2. **One rule that can block.** Take the instruction you repeat most often and turn it into a hook or a CI check.
3. **One plan you read before the code.** Ask the agent for its plan first, and send it back at least once. You'll learn quickly how much was being decided without you.

Then look for the stage where work waits the longest, and fix that one next. That is Anthropic's advice too, and it beats redesigning everything at once.

## What it's for

So, back to the question at the start. The old lifecycle protected the effort of writing code. When that effort shrinks, the documents and sign-offs that only protected it can go.

What stays is the part that was always about judgment. A good lifecycle takes the routine checks off your hands, gathers the evidence, and stops the work at the few points where your decision changes the outcome.

That is what the SDLC is for when AI writes the code: deciding what to trust, with a person making the decision. The agent can do nearly everything on either side of that moment. The moment itself is still ours.

*How this was written: I chose the topic, set the direction and reviewed the plan and the text. Claude helped with the research and drafting.*

---

## References

**Claude's SDLC**
- Louis Claxton, [The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook), Anthropic, 21 August 2026. The full six-stage model.
- Lydia Hallie, [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/), Anthropic, 16 December 2026. Moving from instructions to checks; source of the approval study figures.
- Jason Clinton, [How Anthropic secures its AI-native software development lifecycle](https://claude.com/resources/articles/how-anthropic-secures-its-ai-native-software-development-lifecycle), Anthropic, 21 July 2026. Security at each stage, and the incident described above.
- Louis Claxton, Reshmi Krishna and Bernard Park, [The path to an AI-native SDLC: where and how to start](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start), Anthropic, 17 December 2026. How to adopt it one bottleneck at a time.

**AWS AI-DLC**
- Raja SP, [AI-Driven Development Life Cycle: Reimagining Software Engineering](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/), AWS, 31 July 2025. The original description.
- Anthropic, [Powering the next generation of AI development with AWS](https://www.anthropic.com/news/anthropic-amazon-trainium), 22 November 2024. Background on the two companies' relationship.
- AWS Labs, [aidlc-workflows](https://github.com/awslabs/aidlc-workflows), GitHub, read December 2026. The current open-source version.

**Other views**
- Addy Osmani, [Own the Outer Loop](https://www.oreilly.com/radar/own-the-outer-loop/), O'Reilly Radar, 9 September 2026. On what stays with the engineer.
- François Zaninotto, [Spec-Driven Development: The Waterfall Strikes Back](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back), Marmelab, 12 November 2025. The case against.
- Birgitta Böckeler, [Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), martinfowler.com, 15 October 2025. A careful hands-on comparison.

**Evidence**
- Nathen Harvey and Derek DeBellis, [Announcing the 2025 DORA Report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), Google Cloud, 24 September 2025.
