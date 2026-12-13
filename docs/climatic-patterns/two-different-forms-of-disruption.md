---
title: "Two different forms of disruption"
tags: [prediction]
---


Some disruptions can be anticipated, while others appear without warning. Plan for both predictable and unpredictable change.

## 🗺️ **Wardley Map Example — Two threats to a language school**

```mermaid
wardley-beta
size [760, 440]

anchor Learner [0.96, 0.50]
component Speaking practice [0.75, 0.50] label [12, 5]
component Virtual tutor [0.57, 0.17] label [-39, 24]
component Video lessons [0.41, 0.66] label [-93, 25]
component Connectivity [0.16, 0.82] label [12, 5]

Learner -> Speaking practice
Speaking practice -> Virtual tutor
Speaking practice -> Video lessons
Video lessons -> Connectivity

evolve Video lessons 0.84
```

Cheaper video lessons put predictable pressure on hourly rates. A tutor that learners prefer to a human would change what they buy. Compare lesson prices for the first threat and voluntary repeat use for the second.
