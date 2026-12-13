---
title: Licensing
description: Using legal terms to restrict competitors and lock in an ecosystem.
tags:
- poison
- intellectual-property
- restriction
- lock-in
authors:
- dave-hulbert
stages:
- Product
- Commodity/Utility
goals:
- Defend your position
- Shape the market
- Secure long-term investment
pressures:
- Competitive attack underway
- Facing dominant incumbent
- Regulatory or policy leverage available
leadership_focus:
- Policy advocacy
- Standard stewardship
- Risk framing
quick_signals:
- Competitors monetise your technology via permissive terms that no longer suit you.
- Partners push for clarity on acceptable use before committing deeper.
- You need revenue or control levers beyond pure product innovation.
momentum_moves:
- Audit existing licenses to understand loopholes and strategic exposures.
- Design tiered or dual licensing models aligned to desired behaviours.
- Educate partners on the value exchange behind the updated terms.
watch_outs:
- Imposing terms so restrictive that the ecosystem abandons you.
- Failing to enforce the license consistently, undermining credibility.
- Creating legal complexity your own teams cannot administer.
effort_level: Cross-Functional Initiative
time_horizon: Long-term positioning
---


**Leveraging legal frameworks to restrict competitor use and lock in ecosystems.**

> *"Use of licensing to prevent future competitor moves."*
>
> - Simon Wardley

## 🤔 **Explanation**

### What is Licensing?

Licensing uses legal agreements like patents, copyrights, or trademarks, to control how others can use, modify, or distribute a technology or component. Terms may include field-of-use restrictions, revocable licenses, or dual-licensing models.

:::note

**Licensing** uses legal agreements (licenses) to control how others can use, modify, or distribute your technology. The "poison" aspect refers to structuring licenses in a way that restricts competitors—such as limiting use cases, requiring fees, or imposing terms that make it hard for rivals to compete or switch away. The focus is on actively shaping the ecosystem and locking in users or partners through legal terms.

This uses similar tools but is distinct from [Patents & IPR](/strategies/decelerators/ipr), which focuses on creating legal barriers that slow down competitors' innovation. Licensing is about controlling usage through agreements, while IPR is about preventing access or use altogether.

:::

### Why use Licensing?

By structuring licenses strategically, you can:

- Deter competitor entry into critical domains.
- Create revenue streams via commercial licensing.
- Lock in partners or customers through exclusive rights.

### Wardley Map example — Can a studio ship its game?

```mermaid
wardley-beta
size [760, 440]

anchor Game studio [0.96, 0.55]
component Console release [0.75, 0.55] label [12, 5]
component Custom gameplay [0.50, 0.39] label [-61, 24]
component Game engine [0.41, 0.66] label [12, 5]
component Distribution rights [0.16, 0.46] label [-58, 24]

Game studio -> Console release
Console release -> Custom gameplay
Console release -> Game engine
Game engine -> Distribution rights
```

A studio can buy an engine subscription but still need separate rights to ship on consoles. Price the licence at the planned release volume and check whether switching engines would force a rewrite of the gameplay.

## 🗺️ **Real-World Examples**

### MySQL Dual Licensing

Oracle’s MySQL offers GPL-licensed open source and paid proprietary licenses. Projects requiring commercial terms must purchase a license, generating revenue and controlling adoption.

### Android Open Source Project

Google releases Android under open-source licenses but retains key services under proprietary licenses, guiding ecosystem development under its terms.

## 🚦 **When to Use / When to Avoid**

<Assessment strategyName="Licensing">
  <MapSignals>
    <li>Our map highlights critical components that competitors must use.</li>
    <li>There is significant network effect or data dependency in the technology.</li>
    <li>Competitors rely on integrating or extending our IP.</li>
    <li>The legal environment supports robust IP enforcement.</li>
  </MapSignals>
  <Readiness>
    <li>We have legal expertise to draft and defend complex licenses.</li>
    <li>We can manage community and partner relations under restrictive terms.</li>
    <li>We have resources to enforce agreements if challenged.</li>
    <li>We understand market tolerance for license complexity.</li>
  </Readiness>
</Assessment>

### Use when

- You need to protect core innovations from competitor replication.
- Licensing creates a significant revenue or strategic barrier.
- Enforcement costs are justified by long-term gains.

### Avoid when

- Open ecosystems and rapid innovation outweigh tight control.
- Community backlash or forks could undermine core assets.
- Legal risks or enforcement costs exceed benefits.

## 🎯 **Leadership**

### Core challenge

Crafting license terms that effectively deter competitors without alienating legitimate users or developers.

### Key leadership skills required

- [IP and legal strategy](/leadership-skills/ip-and-legal-strategy) — Legal strategy and IP management.
- [Negotiation and deal-making](/leadership-skills/negotiation-and-deal-making) — Negotiation and contract drafting.
- [Community and ecosystem stewardship](/leadership-skills/community-and-ecosystem-stewardship) — Ecosystem engagement.
- [Governance and policy design](/leadership-skills/governance-and-policy-design) — Risk and compliance oversight.

### Ethical considerations

Overly restrictive licensing can stifle innovation and erode trust. Leaders should assess broader community impact and balance control with collaboration.

## 📋 **How to Execute**

1. Audit core IP assets and dependencies.
2. Define strategic objectives for licensing (protection, revenue, lock-in).
3. Select license models: field-of-use, dual-licensing, revocable.
4. Draft clear, enforceable terms with legal counsel.
5. Communicate licensing strategy transparently to partners and community.
6. Monitor compliance and enforce agreements when necessary.
7. Review and iterate licenses as market and technology evolve.

## 📈 **Measuring Success**

- Reduced competitor use or replication of core assets.
- Licensing revenue and renewal rates.
- Partner and customer satisfaction under license terms.
- Legal enforcement outcomes.
- Sustained market share and ecosystem stability.

## ⚠️ **Common Pitfalls and Warning Signs**

### Over-Complexity

Excessively detailed terms can deter all adopters, including loyal partners.

### Legal Backfire

Aggressive enforcement invites litigation and negative publicity.

### Community Alienation

Open-source communities may fork or abandon overly restrictive licenses.

### Market Fragmentation

Excessive restrictions may create incompatible ecosystems.

## 🧠 **Strategic Insights**

### Dual-Licensing Models as a "Trojan Horse"

Offering both an open-source license (e.g., GPL) and a commercial license for the same product is a powerful "Trojan horse" strategy. The open-source version drives widespread adoption, community engagement, and network effects. The commercial license then captures value from enterprises that are unable or unwilling to comply with the open-source terms (e.g., they want to keep their own code proprietary). This effectively segments the market, allowing a company to benefit from the reach of open source while still generating revenue from commercial users.

### The Double-Edged Sword of Standards Control

Strategic licensing around core technologies can be a powerful way to steer an industry standard. By offering favorable terms to early adopters or key partners, a company can build an ecosystem that inherently favors its technology. However, this control is a double-edged sword. If the licensing is perceived as too restrictive or predatory once the standard gains traction, it can trigger efforts to fork the standard, develop open alternatives, or even invite regulatory scrutiny. The "poison" here is not just in limiting competitors, but potentially in stifling the very ecosystem that gives the standard its power.

### Licensing as a Defensive Moat Against Commoditization

As components in a value chain evolve towards becoming commodities, strategic licensing can act as a defensive moat. By embedding patented technology or copyrighted code within a component and then licensing it under terms that prevent easy replication or modification, a company can slow down the commoditization of its own offerings. For example, a specific performance-enhancing algorithm within a widely used software library could be licensed restrictively. This forces competitors to either license the superior component (creating a revenue stream and dependency) or use inferior alternatives, thus maintaining a differentiation advantage.

### The "Poison Pill" in Ecosystem Partnerships

Licensing terms can be crafted to act as "poison pills" in partnerships or joint ventures, particularly with larger entities that might become competitors. For instance, a license might grant broad usage rights for a joint product but include clauses that severely restrict the use of the underlying core technology if the partnership dissolves or if the partner is acquired by a competitor. This ensures that while the technology can be leveraged for mutual benefit within the alliance, it cannot be easily turned against the original licensor.

### Graduated Licensing for Market Seeding and Capture

A sophisticated licensing strategy can use graduated models to first seed a market and then capture value. Initial versions of a technology might be offered under very permissive licenses to encourage widespread adoption and build a community. Once critical mass is achieved and dependencies are established, subsequent versions or advanced features can be introduced under more restrictive, commercial licenses. The "poison" is the dependency created during the open phase, making it difficult for users to switch away when the terms become less favorable.

### Royalty Stacking and Ecosystem Taxation

In complex ecosystems where multiple patented technologies are required to create a final product (e.g., smartphones), strategic licensing can lead to "royalty stacking." A company holding key patents can license them in a way that, while seemingly reasonable in isolation, contributes to an overall high cost for manufacturers when combined with licenses from other patent holders. If a single entity controls a significant portion of these essential patents, their licensing strategy can effectively "tax" the entire ecosystem, stifling innovation and reinforcing their dominant position.

### The Cultural Impact of Licensing Choices

The choice of a license is not just a legal or business decision; it's a cultural one. An open-source license can foster a community of collaboration and innovation, while a restrictive proprietary license can create a more closed, controlled ecosystem. The license you choose sends a strong signal to developers, partners, and customers about your company's values and its approach to innovation. This can have a long-term impact on your ability to attract talent and build a thriving ecosystem.

### Licensing and the Long-Term View

A short-sighted licensing strategy can maximize short-term revenue but kill a technology in the long run. Overly restrictive or expensive licenses can drive away potential adopters, creating an opening for more open or affordable alternatives to emerge. A successful long-term licensing strategy requires a delicate balance between capturing value and fostering a healthy, growing ecosystem. It often involves thinking in decades, not just quarters.

## ❓ **Key Questions to Ask**

- **Dependency:** Which of our assets are critical bottlenecks in the map?
- **Leverage:** How can license terms create sustainable competitive advantage?
- **Risk:** What is the litigation and reputational risk?
- **Balance:** How do we maintain community goodwill while enforcing control?
- **Evolution:** How will our licensing model adapt to market changes?

## 🔀 **Related Strategies**

- [Patents & IPR](/strategies/decelerators/ipr) — using patents and IPR for control.
- [Open Approaches](/strategies/accelerators/open-approaches) — the inverse: open standards and licenses.
- [Designed to Fail](/strategies/poison/designed-to-fail) — seeding flawed initiatives.
- [Exploiting Network Effects](/strategies/accelerators/exploiting-network-effects) — using network lock-in.
- [Limitation of Competition](/strategies/defensive/limitation-of-competition) — structural barriers to entry.

## ⛅ **Relevant Climatic Patterns**

- [Everything evolves](/climatic-patterns/everything-evolves) – rel: Licensing terms must adapt as technologies evolve and commoditize.
- [Efficiency enables innovation](/climatic-patterns/efficiency-enables-innovation) – rel: Restrictive licensing can stifle innovation by preventing efficient use or combination of technologies.
- [Higher order systems create new sources of worth](/climatic-patterns/higher-order-systems-create-new-sources-of-worth) – rel: Licensing can control access to components needed to build higher-order systems, thus capturing value.
- [Competitors' actions will change the game](/climatic-patterns/competitors-actions-will-change-the-game) – rel: Competitors may challenge licenses or create alternatives, forcing changes in licensing strategy.
- [Past success breeds inertia](/climatic-patterns/past-success-breeds-inertia) – rel: A company successful with a particular licensing model might be slow to adapt it as the market changes.

## 📚 **Further Reading & References**

- [GPLv3 License](https://www.gnu.org/licenses/gpl-3.0.html) — example of strong copyleft.
- [Multi-licensing](https://en.wikipedia.org/wiki/Multi-licensing) — overview of dual and multi-licensing strategies.
