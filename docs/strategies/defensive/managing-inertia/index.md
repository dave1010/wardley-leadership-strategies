---
title: Managing Inertia
description: A defensive strategy focused on proactively identifying and overcoming
  an organization's internal resistance to change to enable adaptation and agility.
tags:
- defensive
- inertia
- change-management
- adaptation
- organizational-change
- resistance
- culture
authors:
- dave-hulbert
stages:
- Custom-Built
- Product
goals:
- Reduce legacy drag
- Stabilise operations
- Unlock new growth
pressures:
- Legacy system drag
- Need to go faster than internal bureaucracy
- Customers are nervous about change
leadership_focus:
- Change management
- Learning culture
- Empowered teams
quick_signals:
- Critical initiatives stall because leaders cling to the old operating model.
- Maps highlight components that should evolve, yet budgets stay locked in maintenance.
- Employees voice fatigue from decision bottlenecks and conflicting priorities.
momentum_moves:
- Expose inertia explicitly on maps and review boards so leaders see the drag.
- Create empowered, cross-functional cells to prove alternative ways of working.
- Reward teams for retiring legacy processes as much as for launching new features.
watch_outs:
- Framing inertia as a people problem instead of addressing structural blockers.
- Launching transformation theatre without sustained sponsorship.
- Failing to give teams the skills and support needed to operate differently.
effort_level: Enterprise Transformation
time_horizon: Medium-term shaping
---

**A defensive strategy focused on proactively identifying and overcoming an organization's internal resistance to change to enable adaptation and agility.**

> *"Implementation of cell based & PST structures along with multiple cultures to deal with aptitude and attitude. Both autonomy and mastery can be enabled by these forms of structure and they avoid the silos and inertia created by traditional structures."*
>
> - Simon Wardley

## 🤔 **Explanation**

### What is Managing Inertia?

Managing Inertia is the process of identifying, understanding, and overcoming the forces within an organization that resist change. Inertia is a natural consequence of success. It stems from reliance on past successful models, established practices, political capital, and the fear of the unknown. This resistance can be a powerful anchor, preventing a company from adapting to shifting market conditions, new technologies, or competitive threats. Managing inertia is not just about pushing change through; it's about creating a culture and operating model that is inherently more adaptable.

### Why is Managing Inertia a critical defensive strategy?

In a constantly evolving market, the inability to change is a death sentence. Proactively managing inertia is critical for survival and success because it:

- **Enables Adaptation:** It allows an organization to respond to threats and opportunities before it's too late.
- **Fosters Agility:** By breaking down resistance, the organization can move faster and more effectively.
- **Prevents Self-Destruction:** It is the primary defense against the complacency that often comes with success.
- **Creates Competitive Advantage:** An organization that is good at managing its own inertia can outmaneuver competitors who are stuck in their old ways.

### Wardley Map example — Moving away from installed software

```mermaid
wardley-beta
size [760, 440]

anchor Accountant [0.96, 0.59]
component Payroll run [0.75, 0.59] label [12, 5]
component Payroll rules [0.50, 0.36] label [-41, 24]
component Hosted payroll [0.42, 0.61] label [-48, 24]
component Sales contract [0.27, 0.41] label [32, 5] (inertia)

Accountant -> Payroll run
Payroll run -> Payroll rules
Payroll run -> Hosted payroll
Payroll run -> Sales contract

evolve Hosted payroll 0.84
```

A vendor can offer hosted payroll long before its sales team wants to sell it. Credit renewals towards commission and compare migration rates across teams. If they stay flat, check which local payroll rules still need manual work.

## 🗺️ **Real-World Examples**

### Netflix's Pivot to Streaming

Netflix is a prime example of a company that successfully managed its inertia. Their DVD-by-mail business was incredibly successful, but they saw that the future was in streaming. They made the difficult decision to invest heavily in a new streaming service, which directly competed with and eventually cannibalized their profitable DVD business. This required overcoming the inertia of their existing, successful model to embrace a new, uncertain future.

### Microsoft's Embrace of the Cloud

Under the leadership of Satya Nadella, Microsoft underwent a massive cultural and strategic transformation. They had to overcome decades of inertia built around the dominance of Windows and Office as licensed software. By shifting the focus to cloud computing (Azure) and subscription services (Office 365), Nadella successfully managed the company's inertia, leading to a remarkable resurgence.

### A Failed Example: Blockbuster

Blockbuster is the classic cautionary tale of a company that failed to manage its inertia. They were the undisputed king of video rentals, and their entire business model was built around physical stores and late fees. They had opportunities to acquire Netflix and to move into streaming, but the inertia of their profitable, established model was too strong. Their failure to adapt led to their bankruptcy.

## 🚦 **When to Use / When to Avoid**

<Assessment strategyName="Managing Inertia">
  <MapSignals>
    <li>Your map shows that your current, profitable business model is built on components that are evolving towards commodity.</li>
    <li>There is a significant gap between how your organization operates and the methods required to succeed in a new, emerging market.</li>
    <li>Competitors are using more modern, agile practices and are gaining market share.</li>
    <li>A new technology or business model threatens to disrupt your industry.</li>
  </MapSignals>
  <Readiness>
    <li>Our leadership team is aligned on the need for change and is willing to lead the effort.</li>
    <li>We have a culture that is open to self-reflection and honest assessment of our weaknesses.</li>
    <li>We are willing to challenge long-held assumptions and sacred cows.</li>
    <li>We have the resources and patience to invest in a long-term transformation.</li>
  </Readiness>
</Assessment>

### Use when

- This is a continuous, ongoing strategy, not a one-time fix. It should be a constant focus for any organization that wants to survive in the long term.
- It is especially critical during times of significant market or technological change.

### Avoid when

- Never. A failure to manage inertia is always a strategic vulnerability. However, the *intensity* of the effort may vary depending on the stability of the market.

## 🎯 **Leadership**

### Core challenge

The core leadership challenge is to create a sense of urgency for change, even when the company is currently successful. It is deeply counter-intuitive for a successful organization to question the very things that made it successful. Leaders must have the courage to challenge the status quo, confront uncomfortable truths, and guide the organization through a period of uncertainty and discomfort.

### Key leadership skills required

- [Strategic communication and storytelling](/leadership-skills/strategic-communication-and-storytelling) — The ability to articulate a clear and compelling vision for the future that makes the pain of change worthwhile.
- [Change leadership and transformation](/leadership-skills/change-leadership-and-transformation) — The skill to design and execute a structured process for managing the transition.
- [Stakeholder alignment and influence](/leadership-skills/stakeholder-alignment-and-influence) — The ability to understand and address the fears and concerns of employees who are resistant to change.
- [Risk management and resilience](/leadership-skills/risk-management-and-resilience) — The fortitude to stay the course through the inevitable setbacks and resistance that come with any major change effort.

### Ethical considerations

Managing inertia often involves making difficult decisions that affect people's jobs and careers. It is crucial to handle these changes with transparency, fairness, and empathy. Using fear or manipulation to force change is unethical and will ultimately backfire by creating a toxic culture of distrust.

## 📋 **How to Execute**

1. **Create a Sense of Urgency:** Use data, storytelling, and market analysis to make the case that the status quo is unsustainable.
2. **Build a Guiding Coalition:** Assemble a team of influential leaders who are committed to the change.
3. **Develop a Vision and Strategy:** Clearly define the future state and the strategy for getting there. Use Wardley Maps to visualize the landscape and the necessary evolution.
4. **Communicate the Vision:** Use every available channel to communicate the vision for change and the reasons behind it.
5. **Empower Action:** Remove obstacles to change, alter systems or structures that undermine the vision, and encourage risk-taking and creative problem-solving.
6. **Generate Short-Term Wins:** Plan for and create visible, unambiguous successes as soon as possible to build momentum.
7. **Consolidate Gains and Produce More Change:** Use the credibility from early wins to tackle bigger problems and embed the change deeper into the organization.
8. **Anchor New Approaches in the Culture:** Make the changes stick by ensuring they are reflected in the organization's core values, norms, and shared behaviors.

(This process is adapted from John Kotter's 8-Step Process for Leading Change.)

## 📈 **Measuring Success**

- **Adaptability:** Is the organization able to respond more quickly and effectively to new threats and opportunities?
- **Employee Engagement:** Do surveys and feedback show that employees understand and support the new direction?
- **Successful Initiatives:** Is the organization successfully launching new products or entering new markets that were previously blocked by inertia?
- **Business Results:** Is the change effort leading to improved financial performance, market share, or other key business metrics?

## ⚠️ **Common Pitfalls and Warning Signs**

### Lack of Leadership Commitment

If the leadership team is not fully and visibly committed to the change, it is doomed to fail.

### Poor Communication

If employees do not understand the reasons for the change, they will resist it.

### Ignoring Culture

Attempting to change an organization's processes without addressing its underlying culture is a common cause of failure.

### Victory Declared Too Soon

Real change takes time. Declaring victory after the first short-term win is a recipe for seeing the change effort unravel.

## 🧠 **Strategic Insights**

### Inertia is a Function of Past Success

The more successful a company has been, the harder it is for it to change. The very things that created the success become sacred cows that are difficult to challenge.

### Structure Follows Strategy

To overcome inertia, you often need to change the organizational structure to align with the new strategy. This could involve creating new teams, changing reporting lines, or even spinning off new business units.

## ❓ **Key Questions to Ask**

- **The Unspoken Truths:** What are the things that everyone knows are true about our business but no one is willing to say out loud?
- **Our Sacred Cows:** What are the past successes or established practices that are holding us back from embracing the future?
- **The Forces of Resistance:** Who are the individuals and groups that are most likely to resist this change, and why?
- **The Case for Change:** Do we have a clear, compelling, and data-driven case for why we must change?

## 🔀 **Related Strategies**

- **[Reinforcing Competitor Inertia](/strategies/competitor/reinforcing-competitor-inertia)**: The flip side of managing your own inertia is exploiting your competitor's. By understanding their sources of inertia, you can make moves that they will be slow to respond to.
- **[Change Management](https://en.wikipedia.org/wiki/Change_management)**: This is the broad discipline that provides the tools and frameworks for managing inertia.

## ⛅ **Relevant Climatic Patterns**

- [Past success breeds inertia](/climatic-patterns/past-success-breeds-inertia) – trigger: recognizing how previous wins create resistance to change.
- [Inertia can kill an organisation](/climatic-patterns/inertia-can-kill-an-organisation) – influence: unresolved inertia can lead to failure.

## 📚 **Further Reading & References**

- **[Leading Change](/books/leading-change)** by John P. Kotter. The classic, foundational text on managing organizational change.
- **[The Innovator's Dilemma](/books/the-innovators-dilemma)** by Clayton M. Christensen. Explains why successful companies often fail to adapt to disruptive change.
- **[Who Says Elephants Can't Dance?](/books/who-says-elephants-cant-dance)** by Louis V. Gerstner Jr. A firsthand account of managing the massive inertia at IBM to turn the company around.
