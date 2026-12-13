---
title: "No one size fits all"
tags: [components]
---


A system is built from components that sit at different stages of evolution. Experimental parts require freedom to change, while industrialised parts demand stability and efficiency. Because of this mix, a single management or delivery method cannot suit every component.

This is true in software development as much as in purchasing.
Approaches need to vary:

- **Exploratory work** benefits from lightweight, flexible techniques such as Agile.
- **Maturing products** call for practices that reduce waste and measure learning, often associated with Lean thinking.
- **High‑volume commodities** rely on repeatability and tight control, where methods like Six Sigma shine.

The same variety applies to purchasing, budgeting, and even organisational structure. For any large endeavour, expect to blend multiple approaches rather than forcing everything into one.

## 🗺️ **Wardley Map Example — Running a weather service**

```mermaid
wardley-beta
size [760, 440]

anchor Farmer [0.96, 0.52]
component Frost alert [0.77, 0.52] label [16, -6]
component Local frost model [0.65, 0.16] label [-57, 24]
component Weather feed [0.49, 0.67] label [-45, 24]
component Text messaging [0.44, 0.82] label [12, 5]

Farmer -> Frost alert
Frost alert -> Local frost model
Frost alert -> Weather feed
Frost alert -> Text messaging
```

Test the model against field observations, negotiate feed coverage and monitor delivery failures for texts. Applying the same uptime target to an unproven forecast would tell you little about its accuracy.
