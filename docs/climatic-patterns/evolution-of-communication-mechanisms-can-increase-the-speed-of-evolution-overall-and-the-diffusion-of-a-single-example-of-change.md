---
title: "Evolution of communication mechanisms increases overall speed"
tags: [speed]
---


Better ways of sharing information accelerate how quickly new ideas spread. Faster diffusion of one change often sparks further waves of evolution.

Evolution of communication mechanisms increases overall speed: AI mediates and accelerates communication between humans and systems, pushing coordination costs down dramatically.

## 🗺️ **Wardley Map Example — Sharing a repair across workshops**

```mermaid
wardley-beta
size [760, 440]

anchor Technician [0.96, 0.55]
component Working machine [0.75, 0.55] label [12, 5]
component Repair technique [0.52, 0.30] label [-113, 25]
component Service manual [0.42, 0.64] label [12, 5]
component Video sharing [0.16, 0.41] label [-46, 24]

Technician -> Working machine
Working machine -> Repair technique
Working machine -> Service manual
Repair technique -> Video sharing

evolve Video sharing 0.78
```

A mechanic posts a repair that used to travel by word of mouth. Track the first workshop to repeat it and the first to publish an improvement. The two dates distinguish spread from refinement.
