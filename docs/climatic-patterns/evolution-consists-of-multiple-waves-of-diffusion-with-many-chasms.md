---
title: "Evolution consists of multiple waves of diffusion"
tags: [components]
---


Change rarely happens in one smooth curve. Adoption tends to surge then stall as it crosses different chasms before the next wave picks up.

Each wave must bridge its own set of chasms to reach maturity.

## 🗺️ **Wardley Map Example — Why a virtual clinic stalls**

```mermaid
wardley-beta
size [760, 440]

anchor Patient [0.96, 0.52]
component Remote consultation [0.75, 0.52] label [16, -6]
component Reimbursement [0.51, 0.34] label [-106, -15]
component Video call [0.39, 0.71] label [12, 5]
component Billing codes [0.16, 0.36] label [-42, 24]

Patient -> Remote consultation
Remote consultation -> Reimbursement
Remote consultation -> Video call
Reimbursement -> Billing codes

evolve Billing codes 0.68
```

Patients paying directly can use video visits immediately. The next wave may depend on insurers accepting a common billing code. Check rejected claims before investing in better video.
