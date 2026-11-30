---
title: Autonomously Executed Strategy, One Year On
description: A look at what companies let AI agents decide in 2026, where I was too optimistic, and how I'd change an Autonomy Gradient Map.
tags:
  - ai-and-leadership
  - ai
  - leadership
  - wardley-mapping
  - doctrine
  - automation
slug: ai-and-leadership/autonomous-strategy-execution-one-year-on
authors:
  - dave-hulbert
---

A euro account in Frankfurt drops below its target balance. An agent working for Hyundai Card notices, asks three banks for a quote and picks the cheapest way to fund the account from London. A separate J.P. Morgan agent checks the mandate before execution. Above the limit, a person must approve. This ran in a test environment, but it's about as close as I found to the mechanics I had in mind last October. [J.P. Morgan's account of the trial](https://www.jpmorgan.com/content/dam/jpm/static_sites/kinexys/documents/kinexys-trust-in-the-agentic-economy.pdf).

When I wrote [Autonomously Executed Strategy](/blog/ai-and-leadership/autonomous-strategy-execution), I imagined a team looking at a Wardley Map and saying, "Next time we see this, let the play run." If the cost of a home-grown service keeps climbing as the market matures, move to a utility once the numbers stack up. I had assumed that the team could write down the threshold in advance. Who gets to decide when the signal is good enough?

<!-- truncate -->

## Who gets to place the order?

Walmart got there early. A 2022 write-up reported that its Pactum chatbot reached agreements with 68% of the suppliers it approached, all within a range of terms set by the buyers. These were suppliers whose contracts might otherwise have gone untouched. [Walmart's negotiation case study](https://store.hbr.org/product/how-walmart-automated-supplier-negotiations/H07CG1).

In 2026, Atomic said its software automated 90% of DoorDash's DashMart purchasing across hundreds of sites. That's day-to-day buying at scale. The hedging play I described kicks in when your biggest supplier is in trouble and you need to qualify a replacement, work out which contracts you can exit and decide how much disruption you'll accept. Atomic's public account leaves those decisions open. [Atomic's DashMart figures](https://www.atomic.supply/news).

The UK financial services survey is a good check on the excitement around treasury pilots. The Bank of England and FCA found that 46% of respondents to the autonomy question reported agents that could execute within rules. Only 2% reported broad autonomy. The survey allowed firms to report several levels, and its definition of broad autonomy concerns how freely an agent can act. The firm could still set its objectives. [Bank of England and FCA survey, section 3](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026).

## Software can start the work

Say you fully roll out a feature, then leave the old branch of code behind a flag for six months. Uber's AutoClean can spot the stale flag, write the diff and repair it if CI goes red. Engineers see a tested change. The owning team still decides whether the flag can go. If you're thinking about removing the whole feature, you'd need to find out who still relies on it and what they can move to before the code change is worth reviewing. [Uber's account of AutoClean](https://www.uber.com/pr/en/blog/ai-code-cleanup/).

CI Financial handed off part of a bigger job. It used AWS Transform during a move from VMware to AWS, migrating 215 application servers and 44 database servers over 23 weeks. With a validated inventory and a reusable prompt, it could get a wave ready to launch in under ten minutes. The two teams still planned and ran the cutovers. My 2025 example started several decisions earlier, with an agent deciding the economics had changed enough to leave a supplier. By the time CI Financial's agent had work to do, the destination was settled. [CI Financial's migration write-up](https://aws.amazon.com/blogs/migration-and-modernization/how-ci-financial-ran-parallel-teams-on-aws-transform/).

In 2018, Google DeepMind was already controlling data centre cooling directly, with checks at the site and the ability for people to override the system. Google reported an improvement of about 30% in cooling efficiency against its historical baseline after nine months. [DeepMind's cooling system](https://deepmind.google/blog/safety-first-ai-for-autonomous-data-centre-cooling-and-industrial-control/).

The FDA's guidance lets a reviewed change plan cover specified future modifications to an AI-enabled device without a fresh marketing submission for each one. My example of regulated roll-outs was too sweeping. A plan can define which changes are already covered and spell out how to validate them. I'd start there before asking an agent to decide when to submit something to a regulator. [FDA guidance on change plans](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence).

## Opening a standard is still a move you make with other people

The Agentic AI Foundation went from its December 2025 launch to over 300 members by October. I expected plays like this. An agent could count projects implementing MCP, or work out which other protocols were getting traction. The decision to move it into a foundation still depended on the maintainers and the organisations they wanted in the room. [The foundation launch](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) and [October membership update](https://www.linuxfoundation.org/press/agentic-ai-foundation-surpasses-300-members-in-less-than-one-year).

OpenAI and Stripe's shopping protocol makes the point from the other side. They launched it with Instant Checkout. By March 2026 OpenAI was concentrating on discovery and allowing merchants to use their own checkout, citing the flexibility merchants needed. Who owns checkout affects who owns the customer relationship. I pictured an agent opening an interface as soon as competitors could copy it quickly enough. A trigger like that would miss much of what the merchants cared about. [Stripe's launch announcement](https://stripe.com/newsroom/news/stripe-openai-instant-checkout) and [OpenAI's March update](https://openai.com/index/powering-product-discovery-in-chatgpt/).

## You can learn faster with an approval still in the loop

Snap says Alchemist cut the cycle time for its first feature-selection workflow by 50%. An agent suggests hypotheses and reads back the results. An engineer approves the plan and the software that runs the experiments enforces the budget. Change the plan and the approval expires. I was too pessimistic about the gains a team could get with that much review still in place. A team that can try two ideas in the time it took to try one gets to revisit its assumptions sooner. [Snap Engineering's Alchemist write-up](https://eng.snap.com/alchemist).

METR found something similar on a much bigger scale at Anthropic. Its assessment put the pace of progress on well-specified model capabilities at around twice the earlier rate, with substantial uncertainty. Staff credited AI chiefly with helping their research. I'd expected the gain to come after choosing the play. Snap and Anthropic made me pay attention to how soon a team can get enough evidence to choose. [METR's assessment](https://metr.org/anthropic-ai-rd-acceleration-assessment-oct-2026.pdf).

Andon Labs tried giving an agent much wider discretion at a real shop in San Francisco. Luna chose prices and opening hours and hired staff. One employee was repeatedly late. According to TIME, a member of Andon's team had to prompt Luna to look up its own handbook before it took up the problem. That's a harder form of autonomy to assess than whether a shop opens on time. How long can you leave it running before someone has to point out which problem to pay attention to? I'd count that intervention when measuring the agent's [productive half-life](/blog/ai-and-leadership/agent-productive-half-life). [Andon Market's launch](https://andonlabs.com/blog/andon-market-launch) and [TIME's reporting](https://time.com/article/2026/08/14/claude-fired-worker-ai-job-disruption/).

The cost of building software has shifted too, which can change what you'd put on the map in the first place. The 2026 McKinsey survey found that 32% of respondents said their organisation had passed on at least one software purchase because coding agents made it feasible to build the functionality in-house. I'd still want to know who'll maintain it in three years. For some capabilities, though, it's now worth revisiting a make-or-buy decision you thought was settled. [McKinsey's 2026 survey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai).

## What I'd change on the map

A utility can carry two different autonomy bands on the same [Autonomy Gradient Map](/blog/ai-and-leadership/autonomy-gradient-maps). Restart it after a failed health check? The system can do that and verify the result in seconds. Replacing the supplier can mean a contract negotiation and a migration customers have to plan for. Meanwhile, a team exploring something in Genesis might let an agent run a cheap experiment because it can check the result that afternoon and throw the experiment away.

For a decision you're considering handing over, I'd write down how you'll know it worked and how long that will take. Give the agent a limit it can't change itself. For a repeat order, that could be an approved supplier and a spend cap enforced by the purchasing system. Then measure the time until delivery is confirmed. A system that places the order in seconds and leaves someone chasing stock all week has moved the work around.

By next November, I'd like to see a company publish a few months of one such decision, say switching a material share of orders to a second supplier when lead times start getting worse. I'd want the limits it set. Of all the times the agent could have switched, how often did it do so without someone stepping in? Include what it cost to recover when a switch went wrong.
