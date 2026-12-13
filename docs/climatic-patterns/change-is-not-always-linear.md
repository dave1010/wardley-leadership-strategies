---
title: "Change is not always linear"
tags: [speed]
---


Some shifts happen in leaps or even exponential bursts. Expect periods of rapid transformation rather than a steady, predictable pace.

Discontinuous or exponential curves often replace tidy straight lines.

## 🗺️ **Wardley Map Example — The month every shop can take cards**

```mermaid
wardley-beta
size [760, 440]

anchor Stallholder [0.96, 0.58]
component Card sales [0.75, 0.58] label [12, 5]
component Bank approval [0.50, 0.36] label [-48, 24]
component Card acceptance [0.43, 0.59] label [-113, 25]
component Phone hardware [0.16, 0.71] label [12, 5]

Stallholder -> Card sales
Card sales -> Bank approval
Card sales -> Card acceptance
Card acceptance -> Phone hardware

evolve Card acceptance 0.82
```

Small improvements in readers may make little difference until ordinary phones can accept cards. Then a whole class of shops can skip buying a terminal. Slow bank approval could still delay the jump.

## 🔀 Related Strategies

- [Fast Follower](/strategies/positional/fast-follower) – trigger: wait for signs of rapid change before committing resources.
- [Directed Investment](/strategies/attacking/directed-investment) – influence: sudden shifts can justify concentrated bets.
- [Exploiting Network Effects](/strategies/accelerators/exploiting-network-effects) – influence: network effects drive exponential adoption curves.
