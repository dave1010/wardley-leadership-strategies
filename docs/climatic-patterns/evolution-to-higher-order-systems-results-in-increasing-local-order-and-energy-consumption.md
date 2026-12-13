---
title: "Evolution to higher order systems increases local order"
tags: [financial]
---


As components industrialise, they consume more energy and concentrate complexity elsewhere. The total cost may rise even as efficiency improves.

Energy consumption often grows along with new layers of organisation.

## 🗺️ **Wardley Map Example — A cooler room and a larger power bill**

```mermaid
wardley-beta
size [760, 440]

anchor Facility manager [0.96, 0.50]
component Stable temperature [0.77, 0.50] label [16, -6]
component Predictive cooling [0.59, 0.33] label [-117, 25]
component Sensors [0.48, 0.68] label [12, 5]
component Continuous analysis [0.32, 0.73] label [-134, 25]
component Electricity [0.10, 0.84] label [12, 5]

Facility manager -> Stable temperature
Stable temperature -> Predictive cooling
Stable temperature -> Sensors
Predictive cooling -> Continuous analysis
Sensors -> Electricity
Continuous analysis -> Electricity
```

Adding sensors and continuous analysis can keep each room closer to its target. Include the power used for analysis when comparing buildings. Lower compressor use alone cannot establish a net saving.
