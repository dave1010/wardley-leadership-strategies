---
title: "Components can co-evolve"
tags: [components]
---


Elements of a system don't evolve in isolation. Practices often change alongside the activities they support. For example, new engineering techniques may arise when a related technology matures.

## 🗺️ **Wardley Map Example — Shipping smaller releases**

```mermaid
wardley-beta
size [760, 440]

anchor Shopper [0.96, 0.60]
component Working checkout [0.75, 0.60] label [12, 5]
component Release practice [0.51, 0.35] label [-56, 24]
component Test environments [0.44, 0.57] label [-122, 25]
component Compute [0.16, 0.84] label [12, 5]

Shopper -> Working checkout
Working checkout -> Release practice
Working checkout -> Test environments
Test environments -> Compute

evolve Release practice 0.64
evolve Test environments 0.81
```

Disposable test environments make a test run for every change affordable. Teams shipping smaller changes then demand environments that start in seconds. Each improvement changes the requirements for the other.

## 🔀 Related Strategies

- [Cooperation](/strategies/accelerators/cooperation) – influence: collaborating organisations shape each other's practices.
- [Co-creation](/strategies/ecosystem/co-creation) – trigger: working with users can accelerate the evolution of both product and practice.
