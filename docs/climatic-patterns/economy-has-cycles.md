---
title: "Economy has cycles"
tags: [prediction]
---


Markets move through phases of peace, war and wonder. Each stage calls for different tactics and levels of investment.

## 🗺️ **Wardley Map Example — What follows the server rental business**

```mermaid
wardley-beta
size [760, 440]

anchor Researcher [0.96, 0.41]
component Simulation results [0.75, 0.41] label [16, -6]
component Live experiments [0.57, 0.16] label [-57, 24]
component Server rental [0.42, 0.61] label [-86, 25]
component Electricity [0.16, 0.79] label [12, 5]

Researcher -> Simulation results
Simulation results -> Live experiments
Simulation results -> Server rental
Server rental -> Electricity

evolve Server rental 0.86
```

Imagine a stable market for annual server leases. Metered capacity sparks a price fight, then gives researchers a cheap way to try live experiments. The same map holds a mature business under pressure and the beginnings of another.

## 🔀 Related Strategies

- [Industrial Policy](/strategies/accelerators/industrial-policy) – trigger: government investment often ramps up during war or wonder phases.
- [Last Man Standing](/strategies/markets/last-man-standing) – influence: contraction phases can drive attrition strategies.
