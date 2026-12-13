---
title: "The less evolved something is the more uncertain it becomes"
tags: [prediction]
---


Early-stage ideas carry significant risk. As components mature and standardise, uncertainty reduces and investment becomes safer.

## 🗺️ **Wardley Map Example — Estimating the cost of a new forecast**

```mermaid
wardley-beta
size [760, 440]

anchor Dispatcher [0.96, 0.51]
component Reliable arrival time [0.75, 0.51] label [12, 5]
component Delay prediction [0.56, 0.19] label [-107, 25]
component Route planning [0.41, 0.65] label [12, 5]
component Position feed [0.16, 0.81] label [12, 5]

Dispatcher -> Reliable arrival time
Reliable arrival time -> Delay prediction
Reliable arrival time -> Route planning
Delay prediction -> Position feed
```

The feed has a published price. Whether a new model can predict delays at a busy depot remains an open question. Buy a short sample and test it against actual arrivals before promising delivery windows.
