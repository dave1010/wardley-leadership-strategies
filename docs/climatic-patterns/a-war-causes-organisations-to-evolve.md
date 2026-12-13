---
title: "A 'war' causes organisations to evolve"
tags: [prediction]
---


The point of industrialisation often feels like a battle for survival. Competitive pressure forces organisations to adapt rapidly or be left behind.

## 🗺️ **Wardley Map Example — When hosting becomes self-service**

```mermaid
wardley-beta
size [760, 440]

anchor Developer [0.96, 0.60]
component Running application [0.75, 0.60] label [12, 5]
component Release process [0.50, 0.39] label [-112, -15] (inertia)
component Server provisioning [0.42, 0.61] label [-64, 24]
component Approval queue [0.16, 0.35] label [12, 5]

Developer -> Running application
Running application -> Release process
Running application -> Server provisioning
Release process -> Approval queue

evolve Server provisioning 0.84
```

A rival can provision a server in minutes. A hosting company that buys the same infrastructure still takes days if every release waits for a committee. Who now has authority to approve a routine change?

## 🔀 Related Strategies

- [Alliances](/strategies/ecosystem/alliances) – trigger: wartime competition often drives organisations to band together.
