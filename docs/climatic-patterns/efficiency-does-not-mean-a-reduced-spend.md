---
title: "Efficiency does not mean a reduced spend"
tags: [financial]
---


Making something more efficient can actually lead to greater overall consumption. This is known as Jevons' Paradox and means savings may be temporary as demand rises.

## 🗺️ **Wardley Map Example — The bill for faster tests**

```mermaid
wardley-beta
size [760, 440]

anchor Developer [0.96, 0.56]
component Release confidence [0.75, 0.56] label [12, 5]
component Browser coverage [0.50, 0.36] label [-61, 24]
component Test execution [0.42, 0.63] label [-96, 25]
component Compute [0.16, 0.85] label [12, 5]

Developer -> Release confidence
Release confidence -> Browser coverage
Release confidence -> Test execution
Test execution -> Compute

evolve Test execution 0.82
```

Halving the price of a test run lets a team try more browsers on every change. If it triples the number of runs, its bill rises by half. Track total runs alongside unit cost.

## 🔀 Related Strategies

- [Pricing Policy](/strategies/markets/pricing-policy) – influence: lower prices from efficiency can boost demand rather than reduce costs.
- [Last Man Standing](/strategies/markets/last-man-standing) – trigger: relentless efficiency can fuel the attrition needed to outlast rivals.
