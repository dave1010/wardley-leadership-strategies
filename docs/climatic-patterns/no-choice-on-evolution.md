---
title: "No choice on evolution"
tags: [components]
---


When competitors adopt a more evolved component, others feel pressure to follow. The gains in efficiency and capability create a pull that is hard to resist. This "Red Queen" effect means standing still rarely remains an option: as some players move forward, the rest must keep pace simply to survive.

Adapting early can be an advantage, while delaying often leads to being overtaken by faster moving entrants. Eventually most industries standardise around the new form, and only those that shifted in time remain competitive.

## 🗺️ **Wardley Map Example — Keeping up with overnight quotes**

```mermaid
wardley-beta
size [760, 440]

anchor Broker [0.96, 0.58]
component Insurance quote [0.75, 0.58] label [12, 5]
component Risk judgement [0.51, 0.34] label [-52, 24]
component Address lookup [0.44, 0.56] label [-103, 25]
component Property records [0.16, 0.72] label [12, 5]

Broker -> Insurance quote
Insurance quote -> Risk judgement
Insurance quote -> Address lookup
Address lookup -> Property records

evolve Address lookup 0.82
```

When rivals include instant address checks in every quote, a broker still paying staff to search records must absorb the extra cost. The broker can retain expert judgement while replacing the lookup.
