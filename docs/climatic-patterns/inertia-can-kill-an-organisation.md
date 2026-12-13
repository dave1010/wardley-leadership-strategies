---
title: "Inertia can kill an organisation"
tags: [inertia]
---


When change is resisted for too long, even a successful company may fail. Being slow to adapt leaves the door open for faster rivals to take its place.

## 🗺️ **Wardley Map Example — When the service desk loses its calls**

```mermaid
wardley-beta
size [760, 440]

anchor Shop owner [0.96, 0.61]
component Working till [0.75, 0.61] label [12, 5]
component Onsite repairs [0.50, 0.39] label [-93, 25] (inertia)
component Remote updates [0.42, 0.64] label [-55, 24]
component Van fleet [0.16, 0.48] label [32, 5] (inertia)

Shop owner -> Working till
Working till -> Onsite repairs
Working till -> Remote updates
Onsite repairs -> Van fleet

evolve Remote updates 0.83
```

A support firm pays for vans on long leases while rivals fix tills remotely. Calculate the remaining calls per van at each renewal. If revenue falls below lease payments before the contracts end, even a profitable repair can leave the firm short of cash.

## 🔀 Related Strategies

- [Managing Inertia](/strategies/defensive/managing-inertia) – influence: proactively addressing internal resistance prevents this outcome.
