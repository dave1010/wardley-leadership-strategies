---
title: "Everything evolves"
tags: [components]
---


All parts of a value chain move from novel beginnings toward well defined commodities. Competition and user demand push activities, practices, and even mental models from experimentation to standardisation. Early on you might custom build an entire stack yourself, but over time those same capabilities become utilities that you simply plug into.
Supply and demand competition drives this progression.

This evolution means every component has a history and a future. Knowing that change is inevitable helps leaders anticipate when once "special" capabilities will become routine services and when new components may be about to appear.

Everything evolves: AI and automation capability is no exception. It’s diffusing from novel prototypes to industrialised utilities, with agents following the same product-to-commodity trajectory.

## 🗺️ **Wardley Map Example — An assistant’s moving parts**

```mermaid
wardley-beta
size [760, 440]

anchor Paralegal [0.96, 0.46]
component Case summary [0.77, 0.46] label [12, 5]
component Drafting assistant [0.59, 0.34] label [-116, 25]
component Citation checks [0.52, 0.55] label [12, 5]
component Language model [0.32, 0.64] label [-112, 25]
component Cloud compute [0.10, 0.85] label [12, 5]

Paralegal -> Case summary
Case summary -> Drafting assistant
Case summary -> Citation checks
Drafting assistant -> Language model
Language model -> Cloud compute

evolve Drafting assistant 0.61
evolve Language model 0.82
```

A firm builds its own drafting assistant on a commercial model. As suppliers converge on similar interfaces, the firm can test several models against the same case files. Buying an entire assistant becomes a separate decision once products handle the firm’s citation checks.
