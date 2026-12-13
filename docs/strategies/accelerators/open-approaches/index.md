---
title: Open Approaches
description: Making something open—source, standards, data, or APIs—to accelerate adoption, drive commoditisation, and enable ecosystem growth.
tags: [open approaches, accelerators, open source, open standards, open data, collaboration, community, commoditisation]
authors: [dave-hulbert]
stages:
  - Product
  - Commodity/Utility
goals:
  - Accelerate adoption
  - Shape the market
  - Build ecosystem leverage
pressures:
  - Facing dominant incumbent
  - Ecosystem fragmentation
  - Customers are nervous about change
leadership_focus:
  - Community stewardship
  - Licensing strategy
  - Narrative building
quick_signals:
  - Users or partners avoid your offer because of licensing or integration friction.
  - You benefit more from scale and ecosystem health than from direct control.
  - Competitors lean on proprietary lock-in while sentiment favours openness.
momentum_moves:
  - Choose what to open and what remains differentiating to you.
  - Establish contribution guidelines and community rituals early.
  - Pair the open asset with services or higher-order value capture.
watch_outs:
  - Opening crown-jewel capabilities without a replacement advantage.
  - Community governance that lacks clarity or favours a single participant.
  - Failing to invest in documentation and onboarding for new contributors.
effort_level: Cross-Functional Initiative
time_horizon: Medium-term shaping
---

**Strategically making software, data, standards, or APIs open to drive adoption, commoditisation, and ecosystem growth.**

> *"Encouraging competition through open source, open data, open APIs, open processes by removing barriers to adoption and encouraging a focus for competition."*
>
> – Simon Wardley

<AssessmentToolAdvert strategyName="Open Approaches" />

## 🤔 **Explanation**

### What are Open Approaches?

Open Approaches are the deliberate act of making a technology, standard, data set, or interface openly available, removing proprietary restrictions to encourage widespread adoption and rapid evolution.

This can include:

- Open source software
- Open standards
- Open data
- Open APIs

The goal is to eliminate friction (cost, licensing, integration) and create a foundation others can build on. This accelerates commoditisation, enables network effects, and often shifts competition to higher layers of value. Open Approaches are frequently used to undercut incumbents, set de facto standards, or build robust ecosystems.

### Why use Open Approaches?

- To drive adoption and become the standard in a market
- To commoditise a layer and move competition elsewhere
- To build a vibrant ecosystem of contributors and partners
- To undercut a rival’s proprietary advantage
- To accelerate innovation through community involvement

### How to use Open Approaches

- Identify a component that is not your core differentiator but is critical to the ecosystem
- Remove barriers: open the code, data, or interface
- Foster a community and governance model
- Ensure you have a business model that benefits from openness (e.g., services, higher-order offerings)

### Wardley Map example — Opening a design file format

```mermaid
wardley-beta
size [760, 440]

anchor Architect [0.96, 0.55]
component Shared plans [0.75, 0.55] label [12, 5]
component Clash detection [0.50, 0.36] label [-103, 25]
component Design editor [0.42, 0.62] label [12, 5]
component File format [0.16, 0.42] label [-36, 24]

Architect -> Shared plans
Shared plans -> Clash detection
Shared plans -> Design editor
Clash detection -> File format
Design editor -> File format

evolve File format 0.81
```

An editor vendor could publish its format and a suite of example files. If rival editors can round-trip a plan without losing dimensions, the vendor has a bigger market for its clash detection tool and less power to lock in editor sales.

## 🗺️ **Real-World Examples**

### Netscape/Mozilla

In 1998, Netscape open-sourced its browser code, creating Mozilla, in a bold move to counter Microsoft’s dominance. This rallied a global community and accelerated browser innovation, whilst also shifting industry momentum toward open standards. The Mozilla project became a driving force in the W3C and web standards ecosystem, championing interoperability and pushing for a more open, standards-driven web. While Netscape itself did not survive, its open approach fundamentally reshaped the browser market and laid the groundwork for modern web collaboration.

### Google Android

Google released Android as open source, eliminating licensing fees and restrictions for device manufacturers. This openness fueled rapid adoption and made Android the world’s leading smartphone operating system. While the Android Open Source Project (AOSP) allowed anyone to use and modify the core OS, Google maintained significant influence through proprietary Google Play Services and the app ecosystem. By requiring manufacturers to include these services for full compatibility and access to popular apps, Google retained strategic control and monetised the platform through services and advertising, even as the base OS remained open.

### Open Data Initiatives

Governments and organizations releasing open data sets, such as GPS signals, weather information, or public transport data, have enabled entire industries to emerge and thrive. For example, Transport for London (TfL) provides open APIs for real-time transit data, empowering developers to create journey planners, accessibility tools, and mobility apps. This has resulted in more innovation, ecosystem growth, and unlocked new business opportunities.

### AWS and the Cloud Battle (2006 Wardley Map)

This Wardley Map, created by Chris Adams, illustrates the landscape of AWS in 2006 and highlights how the "battle for cloud" was ultimately lost by competitors who failed to embrace open approaches. Amazon's early lead and proprietary ecosystem, coupled with the lack of open, API-compatible alternatives from competitors, allowed them to dominate the IaaS market. The article argues that a deliberate offensive strategy using open APIs could have fostered a healthier, more competitive ecosystem by undermining Amazon's barriers to entry.

![Wardley Map for AWS in 2006](/img/maps/2017-09-wardley-map-for-aws-in-2006-a-bit-less-common.png)

*Map credit: [Chris Adams](https://awmug.wordpress.com/author/mrchrisadams/). For a detailed analysis, see the article: [How the battle for Cloud was lost, mapped](https://awmug.wordpress.com/2017/09/20/how-the-battle-for-cloud-was-lost-mapped/).*

### Cautionary Example: The Fragmentation of Android

While Android's openness was a strategic success for Google, it also created significant challenges. The Android Open Source Project (AOSP) allowed any manufacturer to create their own version of the OS, leading to a fragmented ecosystem. This meant that apps might work on one manufacturer's phone but not another's, creating a poor experience for both users and developers. Google has tried to manage this with compatibility requirements for accessing its Play Store, but the underlying fragmentation remains a persistent issue, demonstrating that openness without strong governance can lead to chaos and a loss of strategic control.

## 🚦 **When to Use / When to Avoid**

<Assessment strategyName="Open Approaches">
  <MapSignals>
    <li>Our map shows a component that is utility-like or becoming a commodity.</li>
    <li>There is significant friction (cost, licensing, integration) in adoption.</li>
    <li>Competitors or the market are held back by proprietary barriers.</li>
    <li>Ecosystem growth or network effects will impact our other components.</li>
    <li>We are positioned to capture value above the open layer.</li>
  </MapSignals>
  <Readiness>
    <li>We are skilled at community management and governance.</li>
    <li>We have a clear alternative revenue model (e.g., services, premium features).</li>
    <li>We can outpace competitors that might benefit from our openness.</li>
    <li>We can maintain quality and security in an open environment.</li>
    <li>We have the resources to support an open community.</li>
  </Readiness>
</Assessment>

## 🎯 **Leadership**

### Core challenge

Balancing the benefits of openness (adoption, ecosystem, innovation) with the risks (loss of control, monetisation challenges, competitor advantage).

### Key leadership skills required

- [Community and ecosystem stewardship](/leadership-skills/community-and-ecosystem-stewardship) — Strategic ecosystem thinking.
- [Standardization and open strategy](/leadership-skills/standardization-and-open-strategy) — Community building and governance.
- [Strategic communication and storytelling](/leadership-skills/strategic-communication-and-storytelling) — Communication and transparency.
- [Innovation and product leadership](/leadership-skills/innovation-and-product-leadership) — Business model innovation.
- [Risk management and resilience](/leadership-skills/risk-management-and-resilience) — Risk management.
- [Governance and policy design](/leadership-skills/governance-and-policy-design) — Commons stewardship and the ability to translate Ostrom-inspired governance into contribution guidelines.

### Ethical considerations

Leaders must ensure openness is genuine (not “open-washing”), respect contributor rights, and avoid exploiting community labor. Consider the impact on users, partners, and the broader ecosystem.

## 📋 **How to Execute**

1. Identify the component to open (not your core differentiator)
2. Choose the right open model (source, standard, data, API)
3. Remove proprietary barriers (licensing, access, documentation)
4. Establish governance and community processes
5. Codify commons rules with the community: clarify boundaries, align incentives with local context, agree how monitoring works, and outline proportionate sanctions and conflict-resolution paths so the open asset remains trustworthy.
6. Communicate the value and invite participation
7. Monitor, support, and evolve the open asset
8. Capture value through complementary offerings

## 📈 **Measuring Success**

- Growth in adoption and usage
- Number and quality of external contributors
- Ecosystem development (partners, integrations)
- Acceleration of innovation and improvement
- Achievement of strategic objectives (e.g., commoditisation, market share)

## ⚠️ **Common Pitfalls and Warning Signs**

### No clear monetization

Opening something without a plan to make money elsewhere (e.g., open sourcing software but not capitalising on services) can hurt revenue.

### Community misalignment

If you don’t manage the community well, the project may fork or drift away from your strategy, risking loss of control.

### Competitor benefit

Competitors can freely use what you open. If they are better positioned to monetise it, you may inadvertently strengthen them.

### Open-washing

Pretending to be open while retaining hidden restrictions damages trust and undermines the strategy.

## 🧠 **Strategic Insights**

### Openness as an Engine of Commoditisation

Openness is not altruism: it’s a tool to accelerate evolution. When you open a component that’s already heading toward commodity status, you can outpace competitors still clinging to proprietary models. This not only reshapes user expectations but collapses margins across the market, forcing rivals to adapt or die.

In mapping terms, open approaches work best on components moving from product to commodity. You’re lubricating the movement. You’re not driving evolution, rather than  responding to it. But if you open too early (while a component is still in genesis or custom), you may invite chaos and fragmentation. Openness is powerful, but only when timed to evolutionary context.

### Ecosystem as a Strategic Weapon

The real benefit of open isn’t the code or the API, it’s the ecosystem it enables. By removing friction, you invite others to build, integrate, extend. This is leverage, where your strategic footprint grows without linear investment. You become the gravitational centre.

This creates a positive feedback loop: more users → more contributors → more integrations → more value → more users. Over time, your open component becomes the de facto standard, and your position in the ecosystem hardens. The open code is the kernel of a vast, self-reinforcing ecosystem that can be monetised indirectly.

### Counterplay and Strategic Signalling

Openness is not a *safe* play. It’s a signal to others. It invites counterplay: embrace-and-extend, fork-and-commercialise, regulatory capture via “open standards” bodies. You have to anticipate the likely responses, and design your openness accordingly. Licences, governance, branding and community structure all become weapons or shields.

For example, if your competitor is slower-moving or dependent on licensing, opening your stack could force them into a corner. But if they’re faster or better capitalised, they may simply build on what you’ve opened and outcompete you. That’s why open approaches must be paired with a clear value capture model above the open layer: services, analytics, integrations, brand, or trust.

### Ostrom’s Principles as Operating System for Openness

Open assets thrive when governed like shared commons. Define crisp participation boundaries and make sure rules fit local technical and cultural realities rather than copying another community’s bylaws. Invite contributors into rule-making so they own the outcomes, empower peer monitoring, and make sanctions graduated so mistakes become coaching moments instead of exile. Keep dispute resolution lightweight, secure recognition of the community’s autonomy from corporate or regulatory sponsors, and nest governance layers (working groups, foundations, alliances) as the ecosystem scales. Ostrom’s design principles turn abstract “good governance” into concrete rhythms that keep open initiatives legitimate and resilient.

## ❓ **Key Questions to Ask**

- **Value:** What do we gain by making this open?
- **Control:** How will we manage and govern the open asset?
- **Monetisation:** What is our business model above the open layer?
- **Community:** How will we attract and sustain contributors?
- **Risk:** Are we prepared for competitors to benefit from our openness?
- **Governance:** Have we co-created boundaries, monitoring, sanctions, and escalation paths that make the openness durable and fair for participants?

## 🔀 **Related Strategies**

- [Co-creation](/strategies/ecosystem/co-creation) – Inviting others to build on your open platform and drive innovation.
- [Undermining Barriers to Entry](/strategies/attacking/undermining-barriers-to-entry) – Making a technology free removes a barrier and enables new entrants.
- [Embrace and Extend](/strategies/ecosystem/embrace-and-extend) – The inverse: a competitor may embrace your open tech, then extend it with proprietary features.
- [Market Enablement](/strategies/accelerators/market-enablement) – Creating conditions for a market to grow, often by reducing friction.

- [Patents & Intellectual Property Rights](/strategies/decelerators/ipr) - navigating IP frameworks to balance openness with necessary protections and clarify what can be shared.
- [Innovate, Leverage, Commoditize (ILC)](/strategies/ecosystem/innovate-leverage-commoditize) - fostering community-driven innovation on an open foundation, then commoditizing and leveraging successful contributions at scale.
- [Press Release Process](/strategies/attacking/press-release-process) - leveraging strategic communications to announce open milestones, rally contributors, and build momentum around the platform.
- [Fool's Mate](/strategies/attacking/fools-mate) - baiting competitors into underestimating the strategic value of openness before executing differentiated or closed plays.
- [Center of Gravity](/strategies/attacking/centre-of-gravity) - focusing on key open components or community hubs whose control can shift platform influence or disrupt the ecosystem.
- [Education](/strategies/user-perception/education) - shaping perceptions by teaching stakeholders the principles and benefits of open collaboration and governance.
- [Licensing](/strategies/poison/licensing) - choosing license terms to encourage adoption and contributions while maintaining control over derivative uses.
- [Harvesting](/strategies/markets/harvesting) - extracting strategic value or revenue after an open ecosystem has matured and scaled.
- [Standards Game](/strategies/markets/standards-game) - using openness to seed protocols or formats that become de facto standards, locking in an ecosystem.
- [Value Chain Disaggregation and Re-aggregation](/strategies/dealing-with-toxicity/value-chain-disaggregation-and-re-aggregation) - Open approaches can facilitate the disaggregation of value chains by promoting interoperability and standard interfaces between components, and enable new forms of re-aggregation by fostering collaborative ecosystems.

## ⛅ **Relevant Climatic Patterns**

- [Efficiency enables innovation](/climatic-patterns/efficiency-enables-innovation) – trigger: industrialisation of a component often leads to opening it up.
- [Increased stability of lower order systems boosts agility](/climatic-patterns/increased-stability-of-lower-order-systems-increases-agility-and-speed-of-re-combination) – influence: stable open building blocks allow rapid recombination.

## 📚 **Further Reading & References**

- [Linux Foundation case studies](https://www.linuxfoundation.org/resources/case-studies/) – e.g., IBM’s $1B investment in Linux, showing how open source can accelerate technology for strategic benefit.
- [Open Data Institute](https://theodi.org/) – Resources and case studies on open data and its impact.
- [The Cathedral and the Bazaar](https://en.wikipedia.org/wiki/The_Cathedral_and_the_Bazaar) – Seminal essay on open source development models and their strategic implications.
- [Open Banking](https://www.openbanking.org.uk/) – Example of open APIs transforming an industry and enabling new entrants.
