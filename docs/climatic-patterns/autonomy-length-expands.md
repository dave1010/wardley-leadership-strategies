---
title: "Autonomy length expands"
tags: [speed, automation]
---

Automation no longer stops at single tasks. Systems now handle multi-step outcomes, stitching together decision-making, execution, and follow-up actions without constant human intervention.

As autonomy length grows, people increasingly work by setting intent rather than micromanaging each action. Triggering a capability kicks off cascades of work that would previously have taken teams days or weeks to complete.

Landscapes tilt toward those who can orchestrate these longer chains effectively. The winners govern guardrails, monitor performance, and continually evaluate where human judgement needs to re-enter the loop.

## 🗺️ **Wardley Map Example — From finding a room to rebooking a trip**

```mermaid
wardley-beta
size [760, 440]

anchor Traveller [0.96, 0.48]
component Disrupted trip recovery [0.77, 0.48] label [16, -6]
component Rebooking rules [0.60, 0.32] label [-108, 25]
component Hotel search [0.50, 0.63] label [12, 5]
component Reservation changes [0.32, 0.51] label [-141, 25]
component Payment service [0.10, 0.81] label [12, 5]

Traveller -> Disrupted trip recovery
Disrupted trip recovery -> Rebooking rules
Disrupted trip recovery -> Hotel search
Rebooking rules -> Reservation changes
Reservation changes -> Payment service

evolve Reservation changes 0.74
```

A search assistant can suggest another hotel. Once reservation changes become dependable, it can also book the room and refund the difference. A fare above the traveller’s limit still needs a decision.
