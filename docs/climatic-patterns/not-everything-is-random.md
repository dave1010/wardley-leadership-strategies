---
title: "Not everything is random"
tags: [prediction]
---


Some events are certain to happen even if we can't predict precisely when. Think in terms of the probability of what will occur versus the probability of when it will happen.

## 🗺️ **Wardley Map Example — Planning for cheaper storage**

```mermaid
wardley-beta
size [760, 440]

anchor Archivist [0.96, 0.57]
component Readable archive [0.75, 0.57] label [12, 5]
component Format recovery [0.51, 0.34] label [-55, 24]
component Storage [0.42, 0.61] label [-53, 25]
component Power [0.16, 0.82] label [12, 5]

Archivist -> Readable archive
Readable archive -> Format recovery
Readable archive -> Storage
Storage -> Power

evolve Storage 0.86
```

The arrow is a bet that storage suppliers will become easier to substitute. It gives no date for the next price cut. Preserve export rights now and wait for competing quotes before moving the collection.
