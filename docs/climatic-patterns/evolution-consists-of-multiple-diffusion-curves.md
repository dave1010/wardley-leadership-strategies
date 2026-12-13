---
title: "Evolution consists of multiple diffusion curves"
tags: [prediction]
---


No single adoption pattern explains everything. Different groups uptake technology in waves, each with their own diffusion curve.

## 🗺️ **Wardley Map Example — Several ways to adopt electronic billing**

```mermaid
wardley-beta
size [760, 440]

anchor Supplier [0.96, 0.60]
component Paid invoice [0.75, 0.60] label [12, 5]
component Retail integration [0.50, 0.39] label [-112, -15]
component Accounting package [0.41, 0.65] label [12, 5]
component Invoice format [0.16, 0.42] label [-47, 24]

Supplier -> Paid invoice
Paid invoice -> Retail integration
Paid invoice -> Accounting package
Retail integration -> Invoice format
Accounting package -> Invoice format

evolve Invoice format 0.79
```

Small firms can adopt electronic invoices through a software update. Large retailers may wait for a procurement overhaul. Track adoption separately for each group even when they exchange exactly the same file.
