---
title: "Shifts from product to utility show punctuated equilibrium"
tags: [speed]
---


When a product becomes a utility the transition often comes in sudden bursts. Long periods of refinement are punctuated by rapid adoption.

## 🗺️ **Wardley Map Example — The licence renewal cliff**

```mermaid
wardley-beta
size [760, 440]

anchor Finance team [0.96, 0.63]
component Monthly reporting [0.75, 0.63] label [12, 5]
component Report templates [0.49, 0.41] label [-57, 24] (inertia)
component Database service [0.41, 0.65] label [-116, 25]
component Compute [0.16, 0.82] label [12, 5]

Finance team -> Monthly reporting
Monthly reporting -> Report templates
Monthly reporting -> Database service
Database service -> Compute

evolve Database service 0.84
```

A hosted database may sit alongside licensed installations for years. When a large licence expires, dozens of reports could move together. Check template compatibility before assuming renewal will trigger the switch.
