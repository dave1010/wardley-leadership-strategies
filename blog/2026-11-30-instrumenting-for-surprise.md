---
title: Instrumenting for Surprise
description: How to spot what an AI agent has missed, from forecasts that go wrong to users who quietly disappear.
date: '2026-11-30T23:28:00'
tags:
  - ai-and-leadership
  - ai
  - leadership
  - learning
  - double-loop-learning
slug: ai-and-leadership/instrumenting-for-surprise
authors:
  - dave-hulbert
---

Say a coding agent adds a spreadsheet importer to a project management app. More teams finish setup. The import logs are clean. Support gets fewer tickets than expected. One team takes a look at its new project, goes back to the spreadsheet and never opens the app again. Nobody files a ticket.

In [Autonomously Executed Strategy, One Year On](/blog/ai-and-leadership/autonomous-strategy-execution-one-year-on), I looked at what happens when software can start the work. [Goodhart's Law and the Second Loop](/blog/ai-and-leadership/goodharts-law-and-the-second-loop) asked how a team can tell whether the work serves the right goal. I suggested making it easier to bring real work into the app. Suppose the agent took me up on that. How would we notice what it missed, and how fast?

<!-- truncate -->

## Write down what you expect to happen

Before the importer goes live, I'd ask the agent for a prediction. For every hundred new workspaces offered the importer, it expects two to four more to have a real project by the next day. Support tickets per hundred workspaces should stay in their usual range. Next-week return should stay about the same, including for teams that said at signup they were moving an existing project. Save that with the rollout and say when each result will be ready. Compare like with like, ideally with a group that still sees the old setup.

Now suppose the first two numbers look better than expected. A week later, fewer of the teams moving an existing project have come back than in the group with the old setup. The average looks fine because other teams are doing better. I'd want someone to look at that gap even if every dashboard is green. It could be chance, a broken event or a real shift in how people use the app. The forecast gives the team a reason to find out before the rollout widens.

I'd look at the good surprises too. Some teams might come back more often than expected even though they send few invites. Watch one of them work and you might see the team lead pull up the board in a meeting while everyone else is still getting started. That gives the agent a new idea to try. Could it make that first planning meeting easier?

## Count the people who never got that far

Abraham Wald had damage records from aircraft that made it back. A part with few bullet holes could be a part that was rarely hit or one that, when hit, made the plane less likely to return. The missing planes changed what he could infer from the ones in front of him. [Wald's wartime memoranda](https://www.cna.org/analyses/1980/a-method-of-estimating-plane-vulnerability).

A support queue has a similar problem. It can tell you what people reported, and the import logs can tell you what happened once an upload started. I'd start with a list of teams offered the importer and then ask how many edited a task or came back in the next week. Keep the teams that never start an import in that count. A missing event could mean the team walked away or that the app stopped recording it. Check the event stream and speak to a few people who went quiet. Both checks can tell you something the support queue can't.

Suppose one team says it used coloured rows to show who owned each task. Every row came through, but the colours disappeared and the new board had no owners. The importer did what the product team had asked. On a Wardley Map of getting an existing project up and running, I'd now draw a dependency on carrying over how the team assigns work. Importing the file was only part of that job.

## Ask people who see a different part of the work

An account manager might have watched three customers recreate their colour coding by hand. That's the fourth quadrant, the *unknown known*. Someone in the organisation knows something that the agent's system of record leaves out. An agent can look across support chats, call notes and team messages for concrete examples. Keep links to the original accounts so someone can follow up. I'd also ask frontline staff a question they can answer with a story. When did you last see a customer finish an import and still have work to do?

Ashby's law of requisite variety is a good reason to put those stories alongside product data. A second model or prompt can bring a different reading, especially if the reviewer has a different brief. Ask one to look for abandoned projects and another to find teams that made the import work. Give both the same dashboard and they can agree on the numbers while missing why a customer went back to Excel. [More on requisite variety and organisations](/blog/ai-and-leadership/cybernetic-fate-of-organisations).

## Probe while the change is small

Give a few teams a trial workspace and a copy of a project they actually use. Let them import it and try to run their next planning session from the result. You may discover that one team uses colours for owners and another uses them for deadlines. Try a preview that lets each team say what the colours mean before it commits the import. Leave the original project in place so the team can walk away from the trial.

That's a safe-to-fail probe in Cynefin's complex domain. Snowden's distributed sensemaking adds a way to look across short accounts from different people for patterns worth following. An agent can do much of the legwork for both, from setting up trial workspaces to finding stories that cut against the most common explanation. In the [organisational chaos engineering post](/blog/ai-and-leadership/anti-fragile-chaos-engineering), a drill does something similar for the people and processes around the software. [Snowden and Rancati's field guide](https://op.europa.eu/en/publication-detail/-/publication/712438d0-8c55-11eb-b85c-01aa75ed71a1).

## Leave room to recover

Erik Hollnagel's Safety-II asks how everyday work goes right. I'd talk to a team that got its project running despite the missing colours. Perhaps one person knew who owned each task and fixed the board by hand. A pause button limits who is affected next. The teams that have already moved still need a way to repair their boards. Could support help ten teams do that by tomorrow? What about a hundred? Giving people the tools and time to adapt when the work exceeds their usual capacity is an example of what David Woods calls graceful extensibility. [Hollnagel on Safety-I and Safety-II](https://www.routledge.com/Safety-I-and-Safety-II-The-Past-and-Future-of-Safety-Management/Hollnagel/p/book/9781472423085) and [Woods on graceful extensibility](https://doi.org/10.1007/s10669-018-9708-3).

For the next rollout, I'd pick one prediction, one event that ought to follow and one person who can pause the change. After a surprise, look back at the first clue you could have seen and when someone picked it up. Then ask how long it took the users to get back to work. If either took a week, what would have made it a day?
