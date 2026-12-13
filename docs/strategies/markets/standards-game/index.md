---
title: Standards Game
description: Driving adoption of your technology or process until it becomes the dominant standard, locking in customers and constraining competitors.
tags: [standards, markets, dominance, competition, differentiation, switching costs, lock-in]
authors: [dave-hulbert]
stages:
  - Product
  - Commodity/Utility
goals:
  - Shape the market
  - Defend your position
  - Build ecosystem leverage
pressures:
  - Ecosystem fragmentation
  - Facing dominant incumbent
  - Customers are nervous about change
leadership_focus:
  - Standard stewardship
  - Certification and compliance
  - Coalition management
quick_signals:
  - Incompatible approaches are slowing adoption or integration.
  - You already provide the reference implementation most partners copy.
  - Regulators or large buyers seek clarity on what “good” looks like.
momentum_moves:
  - Publish open specifications and supporting test suites.
  - Recruit a neutral or respected body to host the standard.
  - Offer accreditation or compatibility programmes that reinforce trust.
watch_outs:
  - Appearing self-serving and triggering regulatory backlash.
  - Letting the standard stagnate while competitors innovate around it.
  - Failing to resource the operational overhead of maintaining the standard.
effort_level: Enterprise Transformation
time_horizon: Long-term positioning
---

**Intentionally shaping a market standard so others must follow your approach, limiting their ability to differentiate.**

> *"Driving a market to a standard to create a cost of transition for others or remove the ability of others to differentiate."*
>
> -- Simon Wardley

<AssessmentToolAdvert strategyName="Standards Game" />

## 🤔 **Explanation**

### What is the Standards Game?

The Standards Game is the deliberate effort to establish your technology, process, or specification as the de facto or de jure benchmark for an industry. By steering a market toward your standard, you create high switching costs and reduce competitors’ freedom to innovate outside your framework. This can be done openly—through collaborative bodies and open approaches—or covertly by leveraging market dominance until your way becomes unavoidable.

### Why use the Standards Game?

- **Lock in customers** by making alternatives costly or incompatible.
- **Limit competitor differentiation** as rivals must conform to your chosen approach.
- **Guide ecosystem evolution** in a direction that benefits your broader strategy.
- **Simplify integration** and reduce friction for partners, often leading to network effects.

### How to use the Standards Game

1. Offer a reference implementation or open specification to encourage adoption.
2. Build alliances and industry consortia to legitimise the standard.
3. Use lobbying or regulatory engagement to enshrine the standard in policy when possible.
4. Maintain and evolve the standard so others depend on your guidance and updates.
5. Provide tooling, certification, or compatibility programs to keep participants aligned.

### Wardley Map example — The connector everyone specifies

```mermaid
wardley-beta
size [760, 440]

anchor Cyclist [0.96, 0.60]
component Battery replacement [0.75, 0.60] label [12, 5]
component Battery connector [0.50, 0.39] label [0, 25]
component Battery cells [0.42, 0.64] label [12, 5]
component Compliance tests [0.16, 0.32] label [12, 5]

Cyclist -> Battery replacement
Battery replacement -> Battery connector
Battery replacement -> Battery cells
Battery connector -> Compliance tests

evolve Battery connector 0.79
```

A bike maker publishes its connector dimensions and persuades repair shops to stock compatible packs. Check who controls the compliance tests. A widely adopted connector can still leave every pack maker dependent on a single approval body.

## 🗺️ **Real-World Examples**

### USB and universal compatibility

Intel and partners promoted the USB interface as an open standard, displacing a range of proprietary connectors. Once adoption reached critical mass, hardware makers had little choice but to follow.

### GSM mobile standard

European regulators and telecom companies cooperated on the GSM standard, enabling roaming and interoperability across networks. This coordination gave European manufacturers an early global edge and forced others to comply or be left behind.

### Amazon S3 API compatibility

Amazon’s S3 object storage interface has become a de facto standard. Competing clouds often implement S3-compatible APIs so existing tools and applications continue to work, effectively locking users into the S3 model.

## 🚦 **When to Use / When to Avoid**

<Assessment strategyName="Standards Game">
  <MapSignals>
    <li>The market suffers from fragmentation or competing formats.</li>
    <li>We control a technology that others depend on or want access to.</li>
    <li>Adoption of a common approach would create network effects.</li>
    <li>Competitors are divided among incompatible alternatives.</li>
  </MapSignals>
  <Readiness>
    <li>We can provide and maintain a reference implementation.</li>
    <li>We have influence with regulators or standards bodies.</li>
    <li>Our brand or market share is strong enough to drive adoption.</li>
    <li>We are committed to supporting the standard long term.</li>
  </Readiness>
</Assessment>

### Use when

- A unified standard would dramatically reduce friction for customers or partners.
- You have enough market weight or alliances to make your approach stick.

### Avoid when

- Standardising would erode your unique value proposition.
- The market is still exploring radically different solutions and premature standardisation would stifle innovation.

## 🎯 **Leadership**

### Core challenge

Balancing openness to drive adoption with enough control to keep the standard aligned with your strategic interests.

### Key leadership skills required

- [Stakeholder alignment and influence](/leadership-skills/stakeholder-alignment-and-influence) — Coalition building and negotiation.
- [Regulatory and political acumen](/leadership-skills/regulatory-and-political-acumen) — Regulatory awareness and lobbying.
- [Governance and policy design](/leadership-skills/governance-and-policy-design) — Technical governance and ecosystem management.
- [Brand and reputation management](/leadership-skills/brand-and-reputation-management) — Clear communication and marketing.
- [Strategic sensemaking](/leadership-skills/strategic-sensemaking) — Long-term commitment to maintenance.

### Ethical considerations

Leaders must ensure the standard genuinely serves user and industry needs rather than merely entrenching their own power. Transparency in governance helps avoid accusations of lock-in or anticompetitive behaviour.

## 📋 **How to Execute**

1. Map the landscape and identify fragmentation or emerging consensus.
2. Publish or open-source a reference implementation or specification.
3. Recruit partners and form or join a standards consortium.
4. Provide tooling, certification, or compliance tests to ease adoption.
5. Lobby regulators or influential bodies to recognise or mandate the standard.
6. Continually evolve the standard to address new needs while maintaining backward compatibility.

## 📈 **Measuring Success**

- Market share of products or services conforming to your standard
- Number of partners or third parties certified or adopting the standard
- Frequency of regulatory or industry references to your standard
- Reduction in customer churn due to switching costs
- Influence over roadmap and direction of the wider ecosystem

## ⚠️ **Common Pitfalls and Warning Signs**

### Lack of adoption

If early uptake is weak, the standard may never reach critical mass and could be abandoned.

### Perceived vendor lock-in

Heavy-handed control can generate backlash and rival standards, undermining adoption.

### Underestimating maintenance costs

Standards require ongoing stewardship; neglecting updates or compatibility erodes trust.

### Regulatory backlash

Attempts to force a standard can attract antitrust scrutiny or political opposition.

## 🧠 **Strategic Insights**

### Standards as chokepoints

When you define the interface everyone uses, you control the pace of change and become difficult to displace. Others innovate on top of your foundation, not against it.

### Timing matters

Standardise too early and you may freeze an immature approach. Too late and a rival standard may already dominate. Mapping where the component sits on the evolution curve helps judge the right moment.

### Prepare for counterplay

Competitors may attempt embrace-and-extend tactics or create alternative alliances. Monitoring and engaging with these efforts is essential to keep your standard central.

## ❓ **Key Questions to Ask**

- **Influence:** Which organisations or regulators must we convince to legitimise our standard?
- **Adoption:** What incentives can we offer developers or partners to adopt it?
- **Differentiation:** Does controlling this standard truly strengthen our position, or could it commoditise us?
- **Long-term commitment:** Are we ready to maintain governance and backward compatibility for years?
- **Counterplay:** How might competitors respond, and do we have a plan for their alternative standards?

## 🔀 **Related Strategies**

- [Open Approaches](/strategies/accelerators/open-approaches) – Opening code or processes can accelerate adoption and make your approach the default.
- [Defensive Regulation](/strategies/defensive/defensive-regulation) – Embedding a standard in law cements your advantage.
- [Lobbying](/strategies/user-perception/lobbying) – Persuading policymakers or industry bodies to endorse your approach.
- [Raising Barriers to Entry](/strategies/defensive/raising-barriers-to-entry) – Standards can raise compliance costs for newcomers.
- [Designed to Fail](/strategies/poison/designed-to-fail) – Poisoning rival standards can clear the field for your own.

- [Cooperation](/strategies/accelerators/cooperation) - working with stakeholders to build consensus and reduce friction in standard adoption.
- [Industrial Policy](/strategies/accelerators/industrial-policy) - leveraging government actions and incentives to mandate or encourage standard adoption.
- [Exploiting Network Effects](/strategies/accelerators/exploiting-network-effects) - harnessing network effects to accelerate adoption and entrench the standard.
- [Market Enablement](/strategies/accelerators/market-enablement) - preparing ecosystems and pilot programmes to drive early uptake and validate the standard.
- [Limitation of Competition](/strategies/defensive/limitation-of-competition) - using compliance requirements to restrict alternative solutions and raise entry barriers.
- [Embrace and Extend](/strategies/ecosystem/embrace-and-extend) - adopting standard specifications before layering proprietary extensions to steer its evolution.
- [Alliances](/strategies/ecosystem/alliances) - forming coalitions of organisations to coordinate and promote standardisation efforts.
- [Playing Both Sides](/strategies/attacking/playing-both-sides) - engaging multiple standard bodies or camps in parallel to influence outcomes and retain flexibility.
- [Buyer-Supplier Power](/strategies/markets/buyer-supplier-power) - leveraging control of standard implementation to influence supplier terms and buyer commitments.

## ⛅ **Relevant Climatic Patterns**

- [Everything evolves](/climatic-patterns/everything-evolves) – rel: Standards emerge as components evolve towards commodity; playing the standards game is a way to influence this evolution.
- [Efficiency enables innovation](/climatic-patterns/efficiency-enables-innovation) – rel: Standards often arise to improve efficiency and interoperability, which then enables higher-order innovation.
- [Shifts from product to utility show punctuated equilibrium](/climatic-patterns/shifts-from-product-to-utility-tend-to-demonstrate-a-punctuated-equilibrium) – rel: The establishment of a standard can be a punctuation point in the shift of a component to a utility.
- [Competitors' actions will change the game](/climatic-patterns/competitors-actions-will-change-the-game) – rel: Competitors will fight to establish their own standards or resist yours.
- [No one size fits all](/climatic-patterns/no-one-size-fits-all) – rel: While a standard aims for uniformity, its application might still vary, or competing standards may serve different niches.

## 📚 **Further Reading & References**

- [USB Implementers Forum](https://www.usb.org/) – Example of industry coordination driving a ubiquitous standard.
- [GSM Association](https://www.gsma.com/) – Case study of regulators and industry collaborating on a global mobile standard.
- [RFC 2026 – The Internet Standards Process](https://www.rfc-editor.org/rfc/rfc2026) – Insight into how open standards bodies govern technical specifications.
