---
title: "Creative Destruction"
tags: [financial]
---


Joseph Schumpeter noted that new innovations often sweep away the old. Businesses must adapt or be replaced as technology and markets progress.

## 🗺️ **Wardley Map Example — When directions come with the phone**

```mermaid
wardley-beta
size [760, 440]

anchor Driver [0.96, 0.63]
component Route guidance [0.75, 0.63] label [12, 5]
component Printed atlas [0.49, 0.42] label [-83, 25] (inertia)
component Navigation app [0.41, 0.67] label [12, 5]
component Street data [0.16, 0.55] label [-37, 24]

Driver -> Route guidance
Route guidance -> Printed atlas
Route guidance -> Navigation app
Printed atlas -> Street data
Navigation app -> Street data

evolve Street data 0.81
```

Cheap street updates let apps reroute drivers mid-trip. A publisher may still sell street data even as demand for annual printed editions falls. The distribution business and the survey business face different futures.

## 🔀 Related Strategies

- [Co-opting](/strategies/ecosystem/co-opting) – influence: copying a rival's feature can speed the demise of older approaches.
