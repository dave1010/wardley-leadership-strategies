---
title: "Characteristics change"
tags: [components]
---


As an activity evolves, its traits shift dramatically. In the early stages it is uncertain, rare, and poorly understood. Over time it becomes commonplace, predictable, and focused on efficiency.

(Salaman & Storey described how these traits morph over time.)
Common transitions include:

- **From exploration to standardisation** – novel ideas turn into everyday products and eventually into utilities.
- **From competitive advantage to cost of doing business** – what once differentiated you becomes merely expected.
- **From pets to cattle** – unique, carefully tended systems eventually become disposable and interchangeable.

No matter the domain, these changes happen when competition exists. Recognising how characteristics alter over time helps determine when to invest in experimentation and when to industrialise.

## 🗺️ **Wardley Map Example — Buying a transcription service**

```mermaid
wardley-beta
size [760, 440]

anchor Reporter [0.96, 0.55]
component Interview notes [0.75, 0.55] label [12, 5]
component Speaker identification [0.51, 0.34] label [-72, 24]
component Transcription [0.43, 0.58] label [-86, 25]
component Audio storage [0.16, 0.79] label [12, 5]

Reporter -> Interview notes
Interview notes -> Speaker identification
Interview notes -> Transcription
Transcription -> Audio storage

evolve Transcription 0.82
```

Ask a speaker identification team to demonstrate how it handles overlapping voices. For interchangeable transcription services, compare cost per hour and turnaround guarantees. The questions change as suppliers converge.
