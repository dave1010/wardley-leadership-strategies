---
title: "Increased stability of lower order systems boosts agility"
tags: [speed]
---


Reliable building blocks let you mix and match them quickly. With the basics stable, new combinations can form at speed.

## 🗺️ **Wardley Map Example — Reusing a ticketing service**

```mermaid
wardley-beta
size [760, 440]

anchor Visitor [0.96, 0.56]
component Museum visit [0.75, 0.56] label [12, 5]
component Timed entry [0.52, 0.31] label [-79, 25]
component Audio tour [0.44, 0.56] label [16, -6]
component Ticket validation [0.16, 0.79] label [12, 5]

Visitor -> Museum visit
Museum visit -> Timed entry
Museum visit -> Audio tour
Timed entry -> Ticket validation
Audio tour -> Ticket validation
```

A museum can add an audio tour that recognises the same ticket as the entrance gate. Measure the time to launch a second tour without changing the gate software.

## 🔀 Related Strategies

- [Open Approaches](/strategies/accelerators/open-approaches) – influence: stable open components enable rapid recombination.
- [Cooperation](/strategies/accelerators/cooperation) – trigger: once foundations stabilise, collaboration becomes easier.
