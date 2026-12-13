---
title: "Synthetic labour becomes a commodity"
tags: [components, automation]
---

As AI agents become cheap, abundant, and reliable, the cost of competence collapses. Synthetic labour shifts from an expensive, human-bound resource to a tradable service you can invoke on demand.

When execution is ubiquitous and utility-like, scarcity moves up the stack. Advantage comes from the quality of judgement, the trust you command, and the distribution you can reach, not from access to basic capability.

Leaders have to re-evaluate what they consider differentiating. Owning the orchestration, governance, and ethics around these agent ecosystems becomes more important than performing the work yourself.

## 🗺️ **Wardley Map Example — Which support replies still need judgement?**

```mermaid
wardley-beta
size [760, 440]

anchor Customer [0.96, 0.57]
component Resolved complaint [0.75, 0.57] label [12, 5]
component Refund discretion [0.50, 0.37] label [-59, 24]
component Reply drafting [0.43, 0.59] label [-92, 25]
component Language model [0.16, 0.72] label [12, 5]

Customer -> Resolved complaint
Resolved complaint -> Refund discretion
Resolved complaint -> Reply drafting
Reply drafting -> Language model

evolve Reply drafting 0.81
```

Suppose several services can draft an accurate reply for pennies. The bottleneck moves to deciding when to make an exception. Count complaints reopened after an apparently successful automated reply.
