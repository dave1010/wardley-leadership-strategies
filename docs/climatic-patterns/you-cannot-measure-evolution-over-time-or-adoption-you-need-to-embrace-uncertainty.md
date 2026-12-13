---
title: "You cannot measure evolution over time or adoption"
tags: [prediction]
---


Exact timings are impossible to plot. Instead of chasing precision, accept uncertainty and watch for signals that a shift is under way.

## 🗺️ **Wardley Map Example — A popular system that is still bespoke**

```mermaid
wardley-beta
size [760, 440]

anchor Hospital clerk [0.96, 0.57]
component Appointment booking [0.75, 0.57] label [12, 5]
component Referral rules [0.51, 0.35] label [-90, 25]
component Calendar service [0.39, 0.72] label [12, 5]
component Local integration [0.16, 0.41] label [12, 5]

Hospital clerk -> Appointment booking
Appointment booking -> Referral rules
Appointment booking -> Calendar service
Referral rules -> Local integration
```

Every clinic in a region might use the same referral system after a decade of development. Ask a second supplier to implement its rules. Weeks of local interpretation would still place the work towards the custom end.
