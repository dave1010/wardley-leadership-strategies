---
title: "Rates of evolution can vary by ecosystem"
tags: [components]
---


Markets don't all move at the same speed. Consumer-facing systems often change much faster than long-lived industrial platforms. Understanding the ecosystem helps you gauge how quickly components will evolve.

For example, consumer markets may evolve faster than industrial ones.

## 🗺️ **Wardley Map Example — One sensor in two markets**

```mermaid
wardley-beta
size [760, 440]

anchor Engineer [0.96, 0.54]
component Vibration readings [0.75, 0.54] label [12, 5]
component Turbine monitor [0.50, 0.39] label [-105, 25]
component Fitness tracker [0.40, 0.69] label [12, 5]
component Motion sensor [0.16, 0.77] label [12, 5]

Engineer -> Vibration readings
Vibration readings -> Turbine monitor
Vibration readings -> Fitness tracker
Turbine monitor -> Motion sensor
Fitness tracker -> Motion sensor
```

Consumer brands can change sensors every season. A turbine operator may require years of comparable readings before approving a replacement. Use separate evidence for each market when placing the monitoring products.
