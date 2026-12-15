window.SITE_DATA = {
 "text": {
  "site_title": "ReSURE2 · Indirect economic losses from climate hazards",
  "site_subtitle": "Which method to use for cascading (indirect) losses in coastal cities: an evidence overview from the ReSURE2 PhD project (Leiden University, CML).",
  "intro": "Climate hazards damage buildings and infrastructure directly, but the losses do not stop there: production stops, suppliers and customers elsewhere are hit, and prices change. This site summarises the methods used to estimate these indirect losses, where each method works best, and the studies behind it. Click any method name to see a short explanation.",
  "status_note": "Work in progress. Tables and judgments are drafts to be checked in the literature review.",
  "scope_title": "Methods by spatial scale and economic complexity",
  "scope_caption": "Bars show the spatial scale at which each method is typically applied; height shows how much of the economy's behaviour the method represents. Click a method for an explanation.",
  "tree_title": "Choosing a method for indirect losses: yes/no guide (draft, to be validated)",
  "tree_caption": "Start from the priority of the assessment and follow the yes/no answers. Result box colour shows which hazards the method suits. Click a result for an explanation.",
  "matrix_title": "Method by hazard (draft: my judgment, to be checked in the review)",
  "matrix_caption": "CGE and the supply-side model reach slow hazards through a productivity or input-supply shock. Heat and drought are less documented in my library than floods.",
  "footer": "ReSURE2 PhD project · Institute of Environmental Sciences (CML), Leiden University",
  "methods_title": "What are indirect losses, and how can we estimate them?",
  "methods_intro": "When a flood, storm, heatwave or drought hits a city, it first causes direct damage: the physical destruction of buildings, infrastructure and stock in the area that is hit. Indirect losses are everything that follows from that damage, further away in space or later in time (Thieken 2008). A closed factory stops buying from its suppliers, and its customers run short of the goods it made. These shocks travel along supply chains from industry to industry (Inoue & Todo 2019). Workers who cannot reach their jobs lose income and output (Schulte in den Baeumen 2015), and losses keep adding up until production capacity is rebuilt (Hallegatte 2008). Through trade, a local event can propagate to other regions and countries (Willner 2018; Middelanis 2021). Indirect losses are harder to measure than direct damage because they cannot be observed directly. They depend on how the economy is linked together and how quickly it adapts, and different models of the same event can give quite different results (Avelino 2019; Koks, Carrera 2016; Bachner 2022). The methods below are different ways of tracing those links, from a simple rule of thumb to detailed models of the whole economy.",
  "families_title": "Methods for estimating indirect losses: what each one does",
  "families_caption": "Draft for stakeholder discussion. A more complex method is not automatically better: the right choice depends on the question, the data and the scale. Click a method for more detail.",
  "ladder_title": "How the methods differ: one example, step by step",
  "ladder_example": "Example: a river flood closes a food factory next to the port for two weeks. The direct damage is €10 million.",
  "ladder_caption": "Each step keeps everything from the step before and adds one new idea. Three further approaches do not fit on the ladder; they add something different.",
  "side_title": "Three approaches that add something different"
 },
 "textRich": {
  "methods_intro": [
   {
    "t": "When a flood, storm, heatwave or drought hits a city, it first causes direct damage: the physical destruction of buildings, infrastructure and stock in the area that is hit. Indirect losses are everything that follows from that damage, further away in space or later in time ("
   },
   {
    "t": "Thieken 2008",
    "ref": "R61"
   },
   {
    "t": "). A closed factory stops buying from its suppliers, and its customers run short of the goods it made. These shocks travel along supply chains from industry to industry ("
   },
   {
    "t": "Inoue & Todo 2019",
    "ref": "R19"
   },
   {
    "t": "). Workers who cannot reach their jobs lose income and output ("
   },
   {
    "t": "Schulte in den Baeumen 2015",
    "ref": "R54"
   },
   {
    "t": "), and losses keep adding up until production capacity is rebuilt ("
   },
   {
    "t": "Hallegatte 2008",
    "ref": "R14"
   },
   {
    "t": "). Through trade, a local event can propagate to other regions and countries ("
   },
   {
    "t": "Willner 2018",
    "ref": "R70"
   },
   {
    "t": "; "
   },
   {
    "t": "Middelanis 2021",
    "ref": "R44"
   },
   {
    "t": "). Indirect losses are harder to measure than direct damage because they cannot be observed directly. They depend on how the economy is linked together and how quickly it adapts, and different models of the same event can give quite different results ("
   },
   {
    "t": "Avelino 2019",
    "ref": "R01"
   },
   {
    "t": "; "
   },
   {
    "t": "Koks, Carrera 2016",
    "ref": "R32"
   },
   {
    "t": "; "
   },
   {
    "t": "Bachner 2022",
    "ref": "R02"
   },
   {
    "t": "). The methods below are different ways of tracing those links, from a simple rule of thumb to detailed models of the whole economy."
   }
  ]
 },
 "methods": [
  {
   "id": "simple",
   "name": "Simple ratios",
   "aliases": [
    "Simple ratios",
    "Simple ratios (calibrate per hazard)"
   ],
   "plain": "Indirect loss is a fixed share of direct damage, or an emergency-cost share. Thieken et al. also count emergency costs (evacuation, sandbagging) as indirect.",
   "strength": "Quick first estimate.",
   "weakness": "Crude. Emergency costs do not scale linearly with damage.",
   "example": [
    {
     "t": "Thieken 2008",
     "ref": "R61"
    }
   ],
   "fit": "all"
  },
  {
   "id": "static",
   "name": "Static IO / MRIO",
   "aliases": [
    "Static IO / MRIO",
    "Static IO (one region)",
    "Multi-regional IO (MRIO)",
    "Global MRIO (static)",
    "Static IO/ MRIO"
   ],
   "plain": "Direct damage reduces output or final demand in the hit sectors. An input-output (IO) table, which records who buys from whom, traces how this loss spreads to suppliers. The multi-regional version (MRIO) also follows trade to other regions and countries.",
   "strength": "Shows links between sectors and, with MRIO, between regions, using one table. Easy to explain and low to medium data effort.",
   "weakness": "Static: no recovery over time. Fixed input shares, so no substitution, no price effects and no capacity limits.",
   "example": [
    {
     "t": "Schulte in den Baeumen 2015",
     "ref": "R54"
    },
    {
     "t": "; "
    },
    {
     "t": "Wang 2025",
     "ref": "R69"
    },
    {
     "t": "; "
    },
    {
     "t": "Liu 2024",
     "ref": "R41"
    }
   ],
   "fit": "all"
  },
  {
   "id": "price",
   "name": "Static IO, price version",
   "aliases": [
    "Static IO, price version",
    "Price version (cost-push)",
    "Static IO price version"
   ],
   "plain": "The same IO table, read as costs: damage raises production costs in the hit sectors, and the model traces how those cost increases are passed on to the prices of other sectors.",
   "strength": "Shows price effects along supply chains with little extra data.",
   "weakness": "Assumes damage is fully passed on into prices. Static, and quantities do not respond.",
   "example": [
    {
     "t": "de Maximy 2024",
     "ref": "R06"
    }
   ],
   "fit": "all"
  },
  {
   "id": "ghosh",
   "name": "Supply-side (Ghosh) IO",
   "aliases": [
    "Supply-side (Ghosh) IO",
    "Ghosh IO",
    "Supply-side (Ghosh) IO"
   ],
   "plain": "Reads the IO table by rows instead of columns: when an input runs short (water in a drought, throughput at a closed port), the sectors that use it must cut their output.",
   "strength": "Natural fit for supply shortages, such as heat, drought or a port closure.",
   "weakness": "Debated assumptions about how buyers react to a shortage. Needs a separate model for the direct damage.",
   "example": [
    {
     "t": "Sieg 2019",
     "ref": "R55"
    },
    {
     "t": "; "
    },
    {
     "t": "Jiang 2023",
     "ref": "R22"
    }
   ],
   "fit": "slow"
  },
  {
   "id": "ff",
   "name": "Flood footprint (hydro + IO)",
   "aliases": [
    "Flood footprint",
    "Flood footprint (hydro + IO)",
    "Flood footprint (hydrodynamic + IO)"
   ],
   "plain": "Couples a hydrodynamic flood model (water depth and extent) to the damaged assets of each sector, then to an economic IO model (often ARIO) that tracks how losses spread and recover.",
   "strength": "Strongest link to flood maps, so results are spatially explicit.",
   "weakness": "Flood only. High data effort: flood maps, land use, asset values, depth-damage curves and an IO model.",
   "example": [
    {
     "t": "Koks 2015",
     "ref": "R30"
    },
    {
     "t": "; "
    },
    {
     "t": "Mendoza-Tinoco 2020",
     "ref": "R43"
    },
    {
     "t": "; "
    },
    {
     "t": "Jonkman 2008",
     "ref": "R24"
    }
   ],
   "fit": "flood"
  },
  {
   "id": "ario",
   "name": "ARIO / dynamic IO",
   "aliases": [
    "ARIO / dynamic IO",
    "ARIO"
   ],
   "plain": "Adaptive Regional Input-Output: an IO model run step by step after the disaster. Damaged capacity limits production; firms ration, import, produce extra and rebuild, so losses add up along a recovery path.",
   "strength": "Shows the recovery path over time and the limits of damaged production capacity.",
   "weakness": "Many behavioural settings (recovery speed, rationing rules) are assumed. Prices are barely modelled.",
   "example": [
    {
     "t": "Hallegatte 2008",
     "ref": "R14"
    },
    {
     "t": "; "
    },
    {
     "t": "Koks 2015",
     "ref": "R30"
    },
    {
     "t": "; "
    },
    {
     "t": "Fang 2026",
     "ref": "R11"
    }
   ],
   "fit": "sudden"
  },
  {
   "id": "mria",
   "name": "Hybrid MRIA",
   "aliases": [
    "Hybrid MRIA",
    "Hybrid MRIA / IO with optimisation"
   ],
   "plain": "Multiregional Impact Assessment: a multi-regional table combined with optimisation. After a shock, production and trade are reallocated between regions, within capacity limits, at the lowest cost.",
   "strength": "Captures trade-offs between regions, substitution and capacity limits. Suited to ports and hubs.",
   "weakness": "High data need and hard to explain. No recovery path reported in my library.",
   "example": [
    {
     "t": "Koks & Thissen 2016",
     "ref": "R29"
    },
    {
     "t": "; "
    },
    {
     "t": "Koks 2019",
     "ref": "R31"
    }
   ],
   "fit": "sudden"
  },
  {
   "id": "cge",
   "name": "CGE",
   "aliases": [
    "CGE"
   ],
   "plain": "Computable General Equilibrium: a model of the whole economy with prices. When a shock changes relative prices, firms and households switch between inputs and goods.",
   "strength": "Represents prices and substitution across the whole economy. Can handle slow hazards through a productivity shock.",
   "weakness": "Assumes markets adjust smoothly, which can understate short-term disruption. Substitution parameters are usually taken from the literature. High data need and hard to explain.",
   "example": [
    {
     "t": "Carrera 2015",
     "ref": "R04"
    },
    {
     "t": "; "
    },
    {
     "t": "Sun 2024",
     "ref": "R56"
    },
    {
     "t": "; "
    },
    {
     "t": "Tan 2019",
     "ref": "R59"
    }
   ],
   "fit": "all"
  },
  {
   "id": "abm",
   "name": "Network or agent-based models",
   "aliases": [
    "Network/ Agent-based models",
    "Network or agent-based models",
    "Agent-based / network models"
   ],
   "plain": "Firms or sectors are agents linked by real supplier and transport networks. A shock travels along those links, day by day, with inventories and prices.",
   "strength": "Daily dynamics along real networks, from a local shock to global effects.",
   "weakness": "Network data are often restricted or paid. Hard to calibrate and explain.",
   "example": [
    {
     "t": "Otto 2017",
     "ref": "R49"
    },
    {
     "t": "; "
    },
    {
     "t": "Colon 2020",
     "ref": "R05"
    },
    {
     "t": "; "
    },
    {
     "t": "Middelanis 2021",
     "ref": "R44"
    }
   ],
   "fit": "all"
  }
 ],
 "scope": [
  {
   "id": "cge",
   "label": "CGE",
   "y": 10.0,
   "x0": 2.61,
   "x1": 3.62
  },
  {
   "id": "abm",
   "label": "Network/ Agent-based models",
   "y": 8.44,
   "x0": 1.63,
   "x1": 4.83
  },
  {
   "id": "mria",
   "label": "Hybrid MRIA",
   "y": 7.66,
   "x0": 1.63,
   "x1": 3.57
  },
  {
   "id": "ario",
   "label": "ARIO / dynamic IO",
   "y": 6.89,
   "x0": 1.63,
   "x1": 3.57
  },
  {
   "id": "ff",
   "label": "Flood footprint",
   "y": 5.15,
   "x0": 0.17,
   "x1": 2.47
  },
  {
   "id": "ghosh",
   "label": "Ghosh IO",
   "y": 3.96,
   "x0": 2.33,
   "x1": 3.69
  },
  {
   "id": "price",
   "label": "Static IO, price version",
   "y": 3.16,
   "x0": 2.33,
   "x1": 4.78
  },
  {
   "id": "static",
   "label": "Static IO/ MRIO",
   "y": 2.38,
   "x0": 1.84,
   "x1": 4.78
  },
  {
   "id": "simple",
   "label": "Simple ratios",
   "y": 0.94,
   "x0": 0.17,
   "x1": 3.0
  }
 ],
 "matrix": {
  "hazards": [
   "Flood",
   "Storm / cyclone",
   "Heat",
   "Drought"
  ],
  "rows": [
   {
    "id": "simple",
    "label": "Simple ratios (calibrate per hazard)",
    "values": [
     "Applicable",
     "Applicable",
     "Applicable",
     "Applicable"
    ]
   },
   {
    "id": "static",
    "label": "Static IO / MRIO",
    "values": [
     "Applicable",
     "Applicable",
     "Applicable",
     "Applicable"
    ]
   },
   {
    "id": "price",
    "label": "Static IO, price version",
    "values": [
     "Applicable",
     "Applicable",
     "Less natural",
     "Applicable"
    ]
   },
   {
    "id": "ghosh",
    "label": "Supply-side (Ghosh) IO",
    "values": [
     "Less natural",
     "Less natural",
     "Best fit",
     "Best fit"
    ]
   },
   {
    "id": "ff",
    "label": "Flood footprint (hydro + IO)",
    "values": [
     "Best fit",
     "Needs another hazard model",
     "Needs another hazard model",
     "Needs another hazard model"
    ]
   },
   {
    "id": "ario",
    "label": "ARIO / dynamic IO",
    "values": [
     "Best fit",
     "Best fit",
     "Less natural",
     "Applicable"
    ]
   },
   {
    "id": "mria",
    "label": "Hybrid MRIA",
    "values": [
     "Best fit",
     "Best fit",
     "Less natural",
     "Less natural"
    ]
   },
   {
    "id": "cge",
    "label": "CGE",
    "values": [
     "Applicable",
     "Applicable",
     "Best fit",
     "Best fit"
    ]
   },
   {
    "id": "abm",
    "label": "Network or agent-based models",
    "values": [
     "Applicable",
     "Applicable",
     "Applicable",
     "Applicable"
    ]
   }
  ]
 },
 "tree": [
  {
   "id": "root",
   "parent": "",
   "answer": "",
   "label": "What is the priority?",
   "kind": "root",
   "method": "",
   "fit": ""
  },
  {
   "id": "A",
   "parent": "root",
   "answer": "",
   "label": "A · Simplicity",
   "kind": "branch",
   "method": "",
   "fit": ""
  },
  {
   "id": "A1",
   "parent": "A",
   "answer": "",
   "label": "Only a rough order of magnitude?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "A1y",
   "parent": "A1",
   "answer": "yes",
   "label": "Simple ratios",
   "kind": "result",
   "method": "simple",
   "fit": "all"
  },
  {
   "id": "A2",
   "parent": "A1",
   "answer": "no",
   "label": "One regional or national table enough, no recovery over time?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "A2y",
   "parent": "A2",
   "answer": "yes",
   "label": "Static IO / MRIO",
   "kind": "result",
   "method": "static",
   "fit": "all"
  },
  {
   "id": "A2n",
   "parent": "A2",
   "answer": "no",
   "label": "Go to branch C",
   "kind": "note",
   "method": "",
   "fit": ""
  },
  {
   "id": "B",
   "parent": "root",
   "answer": "",
   "label": "B · Extent of consequences",
   "kind": "branch",
   "method": "",
   "fit": ""
  },
  {
   "id": "B1",
   "parent": "B",
   "answer": "",
   "label": "Effects stay inside the hit city or port region?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "B2",
   "parent": "B1",
   "answer": "yes",
   "label": "Flood extent the main driver, hazard model available?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "B2y",
   "parent": "B2",
   "answer": "yes",
   "label": "Flood footprint (hydro + IO)",
   "kind": "result",
   "method": "ff",
   "fit": "flood"
  },
  {
   "id": "B2n",
   "parent": "B2",
   "answer": "no",
   "label": "Static IO / MRIO",
   "kind": "result",
   "method": "static",
   "fit": "all"
  },
  {
   "id": "B3",
   "parent": "B1",
   "answer": "no",
   "label": "Effects reach other countries or global chains?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "B3y",
   "parent": "B3",
   "answer": "yes",
   "label": "Global MRIO (static)",
   "kind": "result",
   "method": "static",
   "fit": "all"
  },
  {
   "id": "B4",
   "parent": "B3",
   "answer": "no",
   "label": "Trade-offs between regions needed (e.g. a port)?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "B4y",
   "parent": "B4",
   "answer": "yes",
   "label": "Hybrid MRIA",
   "kind": "result",
   "method": "mria",
   "fit": "sudden"
  },
  {
   "id": "B5",
   "parent": "B4",
   "answer": "no",
   "label": "Shock is a supply shortage (water, closed port)?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "B5y",
   "parent": "B5",
   "answer": "yes",
   "label": "Supply-side (Ghosh) IO",
   "kind": "result",
   "method": "ghosh",
   "fit": "slow"
  },
  {
   "id": "B5n",
   "parent": "B5",
   "answer": "no",
   "label": "Static IO / MRIO",
   "kind": "result",
   "method": "static",
   "fit": "all"
  },
  {
   "id": "C",
   "parent": "root",
   "answer": "",
   "label": "C · Economy substitution and dynamics",
   "kind": "branch",
   "method": "",
   "fit": ""
  },
  {
   "id": "C1",
   "parent": "C",
   "answer": "",
   "label": "Recovery path over time needed?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "C2",
   "parent": "C1",
   "answer": "yes",
   "label": "Prices and substitution also matter nationally?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "C2y",
   "parent": "C2",
   "answer": "yes",
   "label": "CGE",
   "kind": "result",
   "method": "cge",
   "fit": "all"
  },
  {
   "id": "C2n",
   "parent": "C2",
   "answer": "no",
   "label": "ARIO / dynamic IO",
   "kind": "result",
   "method": "ario",
   "fit": "sudden"
  },
  {
   "id": "C3",
   "parent": "C1",
   "answer": "no",
   "label": "Prices and substitution matter?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "C3y",
   "parent": "C3",
   "answer": "yes",
   "label": "CGE",
   "kind": "result",
   "method": "cge",
   "fit": "all"
  },
  {
   "id": "C4",
   "parent": "C3",
   "answer": "no",
   "label": "Effects follow physical networks (power, roads)?",
   "kind": "question",
   "method": "",
   "fit": ""
  },
  {
   "id": "C4y",
   "parent": "C4",
   "answer": "yes",
   "label": "Network or agent-based models",
   "kind": "result",
   "method": "abm",
   "fit": "all"
  },
  {
   "id": "C4n",
   "parent": "C4",
   "answer": "no",
   "label": "Static IO, price version",
   "kind": "result",
   "method": "price",
   "fit": "all"
  }
 ],
 "finder": {
  "questions": [
   {
    "q": "Which spatial scale do you need to model?",
    "type": "multi",
    "options": [
     {
      "label": "Local / single event (asset, property)",
      "hint": "",
      "scores": {
       "simple": 2.0,
       "static": -1.0,
       "price": -1.0,
       "ghosh": -1.0,
       "ff": 2.0,
       "ario": -1.0,
       "mria": -1.0,
       "cge": -1.0,
       "abm": -1.0
      }
     },
     {
      "label": "City or port region",
      "hint": "",
      "scores": {
       "simple": 2.0,
       "static": 2.0,
       "price": 1.0,
       "ghosh": 1.0,
       "ff": 2.0,
       "ario": 2.0,
       "mria": 2.0,
       "cge": -1.0,
       "abm": 2.0
      }
     },
     {
      "label": "Regional / national",
      "hint": "",
      "scores": {
       "simple": 2.0,
       "static": 2.0,
       "price": 2.0,
       "ghosh": 2.0,
       "ff": -1.0,
       "ario": 2.0,
       "mria": 2.0,
       "cge": 2.0,
       "abm": 2.0
      }
     },
     {
      "label": "Global (supply chains, trade)",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": 2.0,
       "price": 2.0,
       "ghosh": 1.0,
       "ff": -1.0,
       "ario": -1.0,
       "mria": -1.0,
       "cge": 1.0,
       "abm": 2.0
      }
     },
     {
      "label": "Not relevant",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     }
    ]
   },
   {
    "q": "Which hazard(s)?",
    "type": "multi",
    "options": [
     {
      "label": "Flood",
      "hint": "",
      "scores": {
       "simple": 1.0,
       "static": 1.0,
       "price": 1.0,
       "ghosh": 0,
       "ff": 2.0,
       "ario": 2.0,
       "mria": 2.0,
       "cge": 1.0,
       "abm": 1.0
      }
     },
     {
      "label": "Storm / cyclone",
      "hint": "",
      "scores": {
       "simple": 1.0,
       "static": 1.0,
       "price": 1.0,
       "ghosh": 0,
       "ff": -3.0,
       "ario": 2.0,
       "mria": 2.0,
       "cge": 1.0,
       "abm": 1.0
      }
     },
     {
      "label": "Heat",
      "hint": "",
      "scores": {
       "simple": 1.0,
       "static": 1.0,
       "price": 0,
       "ghosh": 2.0,
       "ff": -3.0,
       "ario": 0,
       "mria": 0,
       "cge": 2.0,
       "abm": 1.0
      }
     },
     {
      "label": "Drought",
      "hint": "",
      "scores": {
       "simple": 1.0,
       "static": 1.0,
       "price": 1.0,
       "ghosh": 2.0,
       "ff": -3.0,
       "ario": 1.0,
       "mria": 0,
       "cge": 2.0,
       "abm": 1.0
      }
     },
     {
      "label": "Not relevant",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     }
    ]
   },
   {
    "q": "How much data effort is acceptable?",
    "type": "single",
    "options": [
     {
      "label": "Low effort: a few days, public data only",
      "hint": "",
      "scores": {
       "simple": 1.0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": -3.0,
       "ario": -2.0,
       "mria": -3.0,
       "cge": -3.0,
       "abm": -3.0
      }
     },
     {
      "label": "Medium effort: weeks, one main dataset to prepare",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": -2.0,
       "ario": -1.0,
       "mria": -2.0,
       "cge": -2.0,
       "abm": -2.0
      }
     },
     {
      "label": "High effort: months, several datasets or models are fine",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     },
     {
      "label": "Not relevant",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     }
    ]
   },
   {
    "q": "Which economic effects must the model capture?",
    "type": "multi",
    "options": [
     {
      "label": "Knock-on effects between sectors",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": 2.0,
       "price": 2.0,
       "ghosh": 2.0,
       "ff": 1.0,
       "ario": 2.0,
       "mria": 2.0,
       "cge": 2.0,
       "abm": 2.0
      }
     },
     {
      "label": "Spillovers to other regions or countries",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": 2.0,
       "price": 1.0,
       "ghosh": 1.0,
       "ff": 1.0,
       "ario": 1.0,
       "mria": 2.0,
       "cge": 2.0,
       "abm": 2.0
      }
     },
     {
      "label": "Recovery path over time",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": -1.0,
       "price": -1.0,
       "ghosh": -1.0,
       "ff": 1.0,
       "ario": 2.0,
       "mria": 0,
       "cge": 1.0,
       "abm": 2.0
      }
     },
     {
      "label": "Prices and substitution",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": -1.0,
       "price": 1.0,
       "ghosh": -1.0,
       "ff": 1.0,
       "ario": 1.0,
       "mria": 1.0,
       "cge": 2.0,
       "abm": 2.0
      }
     },
     {
      "label": "Capacity limits and bottlenecks",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": -1.0,
       "price": -1.0,
       "ghosh": -1.0,
       "ff": 1.0,
       "ario": 2.0,
       "mria": 2.0,
       "cge": 1.0,
       "abm": 1.0
      }
     },
     {
      "label": "Supply shortage (water, closed port)",
      "hint": "Shortage of an input rather than lost demand",
      "scores": {
       "simple": -1.0,
       "static": 0,
       "price": 0,
       "ghosh": 2.0,
       "ff": -1.0,
       "ario": 1.0,
       "mria": 1.0,
       "cge": 1.0,
       "abm": 1.0
      }
     },
     {
      "label": "Spread along physical networks (power, roads, ports)",
      "hint": "",
      "scores": {
       "simple": -1.0,
       "static": -1.0,
       "price": -1.0,
       "ghosh": -1.0,
       "ff": 0,
       "ario": 0,
       "mria": 1.0,
       "cge": -1.0,
       "abm": 2.0
      }
     },
     {
      "label": "Not relevant",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     }
    ]
   },
   {
    "q": "What do the results need to do?",
    "type": "multi",
    "options": [
     {
      "label": "Be easy to explain to non-specialists",
      "hint": "",
      "scores": {
       "simple": 2.0,
       "static": 2.0,
       "price": 1.0,
       "ghosh": 1.0,
       "ff": 1.0,
       "ario": 1.0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     },
     {
      "label": "Show detailed spatial results (maps)",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 2.0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 1.0
      }
     },
     {
      "label": "Give a quick first estimate",
      "hint": "",
      "scores": {
       "simple": 2.0,
       "static": 1.0,
       "price": 1.0,
       "ghosh": 0,
       "ff": -2.0,
       "ario": -1.0,
       "mria": -2.0,
       "cge": -2.0,
       "abm": -2.0
      }
     },
     {
      "label": "Not relevant",
      "hint": "",
      "scores": {
       "simple": 0,
       "static": 0,
       "price": 0,
       "ghosh": 0,
       "ff": 0,
       "ario": 0,
       "mria": 0,
       "cge": 0,
       "abm": 0
      }
     }
    ]
   }
  ],
  "data": [
   {
    "label": "Direct damage estimate per sector or asset",
    "needed": [
     "simple",
     "static",
     "price",
     "ghosh",
     "ario",
     "mria",
     "cge",
     "abm"
    ]
   },
   {
    "label": "An input-output table (regional, national or multi-regional)",
    "needed": [
     "static",
     "price",
     "ghosh",
     "ff",
     "ario",
     "mria"
    ]
   },
   {
    "label": "Multi-regional table with trade between regions",
    "needed": [
     "mria"
    ]
   },
   {
    "label": "Flood maps or a hydrodynamic model",
    "needed": [
     "ff"
    ]
   },
   {
    "label": "Social accounting matrix or CGE database (e.g. GTAP) with elasticities",
    "needed": [
     "cge"
    ]
   },
   {
    "label": "Firm-level or infrastructure network data",
    "needed": [
     "abm"
    ]
   }
  ]
 },
 "explainer": {
  "families": [
   {
    "id": "root",
    "parent": "",
    "label": "Ways to estimate indirect losses",
    "desc": "Losses beyond the hit area or time",
    "best": "",
    "colour": "dark",
    "method": ""
   },
   {
    "id": "rules",
    "parent": "root",
    "label": "Rules of thumb",
    "desc": "No economic model",
    "best": "",
    "colour": "grey",
    "method": ""
   },
   {
    "id": "simple",
    "parent": "rules",
    "label": "Simple ratios",
    "desc": "Adds a fixed percentage to the direct damage.",
    "best": "a quick first estimate",
    "colour": "grey",
    "method": "simple"
   },
   {
    "id": "io",
    "parent": "root",
    "label": "Sector-table models",
    "desc": "Follow who buys from whom (input-output family)",
    "best": "",
    "colour": "teal",
    "method": ""
   },
   {
    "id": "static",
    "parent": "io",
    "label": "Static",
    "desc": "One snapshot, fixed recipes",
    "best": "",
    "colour": "teal",
    "method": ""
   },
   {
    "id": "leontief",
    "parent": "static",
    "label": "Demand-driven (Leontief)",
    "desc": "Customers buy less, so their suppliers lose too.",
    "best": "first screening of spillovers",
    "colour": "teal",
    "method": "static"
   },
   {
    "id": "ghosh",
    "parent": "static",
    "label": "Supply-driven (Ghosh)",
    "desc": "A supplier stops, so the buyers downstream lose.",
    "best": "shortages, e.g. water or a closed port",
    "colour": "teal",
    "method": "ghosh"
   },
   {
    "id": "price",
    "parent": "static",
    "label": "Price version",
    "desc": "Costs rise, so prices rise along the chain.",
    "best": "how prices change",
    "colour": "teal",
    "method": "price"
   },
   {
    "id": "mrio",
    "parent": "static",
    "label": "Multi-regional (MRIO)",
    "desc": "The same models, split by region and country.",
    "best": "losses that cross borders",
    "colour": "teal",
    "method": "static"
   },
   {
    "id": "dynamic",
    "parent": "io",
    "label": "Dynamic",
    "desc": "Adds time and limits",
    "best": "",
    "colour": "teal",
    "method": ""
   },
   {
    "id": "ario",
    "parent": "dynamic",
    "label": "ARIO",
    "desc": "Adds stocks, spare capacity and rebuilding: shows recovery over time.",
    "best": "events followed by rebuilding",
    "colour": "teal",
    "method": "ario"
   },
   {
    "id": "mria",
    "parent": "dynamic",
    "label": "Hybrid regional model (MRIA)",
    "desc": "Regions and sectors reallocate to make the best of what is left.",
    "best": "ports and trade between regions",
    "colour": "teal",
    "method": "mria"
   },
   {
    "id": "whole",
    "parent": "root",
    "label": "Whole-economy models",
    "desc": "Everything adjusts together",
    "best": "",
    "colour": "blue",
    "method": ""
   },
   {
    "id": "cge",
    "parent": "whole",
    "label": "General equilibrium (CGE)",
    "desc": "Prices and wages adjust and buyers switch supplier: economy-wide effect.",
    "best": "long-lasting, economy-wide effects",
    "colour": "blue",
    "method": "cge"
   },
   {
    "id": "linked",
    "parent": "root",
    "label": "Linked and network models",
    "desc": "Follow real links",
    "best": "",
    "colour": "coral",
    "method": ""
   },
   {
    "id": "ff",
    "parent": "linked",
    "label": "Flood footprint",
    "desc": "A flood model gives the damage; an economic model then spreads it.",
    "best": "local floods with detailed maps",
    "colour": "coral",
    "method": "ff"
   },
   {
    "id": "abm",
    "parent": "linked",
    "label": "Network and agent-based",
    "desc": "Follow real links between assets and firms to show cascades.",
    "best": "power, roads and port cascades",
    "colour": "coral",
    "method": "abm"
   },
   {
    "id": "events",
    "parent": "root",
    "label": "Learning from real events",
    "desc": "Look back, not forward",
    "best": "",
    "colour": "sand",
    "method": ""
   },
   {
    "id": "emp",
    "parent": "events",
    "label": "Surveys and statistics",
    "desc": "Study firms and data after real disasters, to test the models.",
    "best": "checking and calibrating the others",
    "colour": "sand",
    "method": ""
   }
  ],
  "ladder": [
   {
    "step": 1,
    "name": "Simple ratios",
    "method": "simple",
    "adds": "A fixed percentage",
    "diff": "Nothing yet: the starting point.",
    "example": "Indirect loss = a set share of the €10 million damage, e.g. 30 %. No model of the economy."
   },
   {
    "step": 2,
    "name": "Demand-driven IO (Leontief)",
    "method": "static",
    "adds": "Links between sectors",
    "diff": "Instead of a guess, it follows who buys from whom.",
    "example": "The closed factory stops buying packaging, transport and energy, so those suppliers lose sales too."
   },
   {
    "step": 3,
    "name": "Supply-driven IO (Ghosh)",
    "method": "ghosh",
    "adds": "The other direction: shortages",
    "diff": "Looks downstream (buyers) instead of upstream (suppliers).",
    "example": "Shops and restaurants that depend on the factory's products cannot get them, so they lose output."
   },
   {
    "step": 4,
    "name": "Price version",
    "method": "price",
    "adds": "Prices instead of quantities",
    "diff": "Asks how much things cost, not how much is produced.",
    "example": "There is less supply; every business using the product will also get affected by the higher cost."
   },
   {
    "step": 5,
    "name": "Multi-regional IO (MRIO)",
    "method": "static",
    "adds": "Regions and countries",
    "diff": "The same logic, but the economy is split by place.",
    "example": "Suppliers in other provinces and countries also lose; the model shows where the disruptions happen."
   },
   {
    "step": 6,
    "name": "ARIO / dynamic IO",
    "method": "ario",
    "adds": "Time, stocks and capacity limits",
    "diff": "Shows the losses day by day while the economy recovers.",
    "example": "The factory reopens step by step, competitors produce extra, stocks run down; total losses depend on how fast rebuilding goes."
   },
   {
    "step": 7,
    "name": "Hybrid regional model (MRIA)",
    "method": "mria",
    "adds": "Reallocation between regions",
    "diff": "Lets production and trade move elsewhere, within capacity.",
    "example": "Cargo and production shift to other ports and regions as far as they have spare capacity."
   },
   {
    "step": 8,
    "name": "General equilibrium (CGE)",
    "method": "cge",
    "adds": "Markets that adjust everywhere",
    "diff": "Prices and wages react, and buyers switch suppliers across the whole economy.",
    "example": "Buyers switch to imports or other producers, wages and prices shift; the long-run national effect is often smaller than in steps 2-7."
   }
  ],
  "side": [
   {
    "name": "Flood footprint",
    "method": "ff",
    "adds": "A detailed hazard map",
    "diff": "Not a new economic idea: it plugs real flood maps into an economic model (often ARIO).",
    "example": "Flood maps show which buildings and sectors on the port are under water, and for how long."
   },
   {
    "name": "Network and agent-based",
    "method": "abm",
    "adds": "Real, named links",
    "diff": "Follows actual firms, roads and power lines instead of sector averages.",
    "example": "The power substation next to the factory fails, so firms connected to it stop too."
   },
   {
    "name": "Surveys and statistics",
    "method": "",
    "adds": "Evidence from past events",
    "diff": "Looks back at real disasters instead of simulating a future one.",
    "example": "Firm surveys after past port floods show how long closures really lasted, to check the models."
   }
  ]
 },
 "columnHelp": {
  "Recovery over time": {
   "what": "Whether the method shows how losses develop week by week or month by month after the event, until the economy has recovered, instead of giving one total.",
   "why": "The total indirect loss depends strongly on how long recovery takes, and policies (such as faster reconstruction) act on that timing."
  },
  "Prices and substitution": {
   "what": "Whether prices can change after the disaster, and whether firms and households can switch to other suppliers or products.",
   "why": "Switching to other suppliers reduces losses, so methods without it tend to overstate them."
  },
  "Capacity limits": {
   "what": "Whether the method knows that damaged firms, and the firms that would replace them, cannot produce more than their remaining capacity (bottlenecks).",
   "why": "Without limits, a model assumes that lost production can be compensated elsewhere, which tends to understate losses after large events."
  },
  "Detailed hazard link (e.g. flood maps)": {
   "what": "Whether the method can use detailed hazard information directly, such as flood maps showing which buildings are under water and how deep, instead of one damage figure for the whole area.",
   "why": "Links losses to specific places, so adaptation measures (dikes, green infrastructure) can be compared location by location."
  }
 },
 "evidenceMap": {
  "header": [
   "Method family",
   "Local / event",
   "City / port region",
   "Regional / national",
   "Global",
   "Cross-scale or not specified"
  ],
  "rows": [
   {
    "method": "Depth-damage, catastrophe models (direct damage)",
    "cells": [
     null,
     [
      [
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Fang 2026",
        "ref": "R11"
       },
       {
        "t": " (flood)"
       }
      ]
     ],
     [
      [
       {
        "t": "Carrera 2015",
        "ref": "R04"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Sieg 2019",
        "ref": "R55"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Scawthorn 2006",
        "ref": "R53"
       },
       {
        "t": " ("
       },
       {
        "t": "HAZUS"
       },
       {
        "t": ", flood)"
       }
      ],
      [
       {
        "t": "HAZUS",
        "ref": "R16"
       },
       {
        "t": " (FEMA 2025, flood)"
       }
      ]
     ],
     [
      [
       {
        "t": "Taguchi 2022",
        "ref": "R58"
       },
       {
        "t": " (flood, business interruption only)"
       }
      ]
     ],
     [
      [
       {
        "t": "Zhou 2023",
        "ref": "R75"
       },
       {
        "t": " (review)"
       }
      ]
     ]
    ]
   },
   {
    "method": "Static IO / MRIO",
    "cells": [
     null,
     [
      [
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": " (waterlogging, with MRIO spillovers)"
       }
      ],
      [
       {
        "t": "Tan 2019",
        "ref": "R59"
       },
       {
        "t": " (rainstorm, compared with CGE)"
       }
      ]
     ],
     [
      [
       {
        "t": "Schulte in den Baeumen 2015",
        "ref": "R54"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": " (waterlogging)"
       }
      ],
      [
       {
        "t": "HAZUS",
        "ref": "R16"
       },
       {
        "t": " (FEMA 2025, indirect module)"
       }
      ],
      [
       {
        "t": "Lenzen 2019",
        "ref": "R36"
       },
       {
        "t": " (cyclone)"
       }
      ],
      [
       {
        "t": "Di Noia 2025",
        "ref": "R07"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Lyu 2023",
        "ref": "R42"
       },
       {
        "t": " (flood, Jiangxi, with MRIO spillovers)"
       }
      ],
      [
       {
        "t": "Yang 2025",
        "ref": "R72"
       },
       {
        "t": " (flood, Nakdong basin)"
       }
      ],
      [
       {
        "t": "Avelino 2019",
        "ref": "R01"
       },
       {
        "t": " (flood, rural counties)"
       }
      ],
      [
       {
        "t": "Jiang 2023",
        "ref": "R22"
       },
       {
        "t": " (flood, Hubei)"
       }
      ]
     ],
     [
      [
       {
        "t": "Wang 2025",
        "ref": "R69"
       },
       {
        "t": " (drought, flood, storm)"
       }
      ],
      [
       {
        "t": "Kuyer & Gottlieb 2025",
        "ref": "R34"
       },
       {
        "t": " (white paper)"
       }
      ],
      [
       {
        "t": "de Maximy 2024",
        "ref": "R06"
       },
       {
        "t": " (review, price version)"
       }
      ],
      [
       {
        "t": "Li & Lenzen 2025",
        "ref": "R37"
       },
       {
        "t": " (preprint, heat, floods)"
       }
      ]
     ],
     [
      [
       {
        "t": "Jin 2020",
        "ref": "R23"
       },
       {
        "t": " (storm surge, static vs dynamic, provincial, Guangdong)"
       }
      ]
     ]
    ]
   },
   {
    "method": "Supply-side (Ghosh) IO",
    "cells": [
     null,
     null,
     [
      [
       {
        "t": "Sieg 2019",
        "ref": "R55"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Jiang 2023",
        "ref": "R22"
       },
       {
        "t": " (supply-side output constraints)"
       }
      ]
     ],
     null,
     null
    ]
   },
   {
    "method": "ARIO / dynamic IO",
    "cells": [
     null,
     [
      [
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Hallegatte 2010",
        "ref": "R15"
       },
       {
        "t": " (storm surge)"
       }
      ],
      [
       {
        "t": "Fang 2026",
        "ref": "R11"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Li 2013",
        "ref": "R38"
       },
       {
        "t": " (flood, London scenario)"
       }
      ],
      [
       {
        "t": "Zhuang 2024",
        "ref": "R76"
       },
       {
        "t": " (urban flood, Wuhan)"
       }
      ]
     ],
     [
      [
       {
        "t": "Hallegatte 2008",
        "ref": "R14"
       },
       {
        "t": " (hurricane)"
       }
      ],
      [
       {
        "t": "Jenkins 2013",
        "ref": "R21"
       },
       {
        "t": " (drought)"
       }
      ],
      [
       {
        "t": "Fang 2026",
        "ref": "R11"
       },
       {
        "t": " (national ripples)"
       }
      ],
      [
       {
        "t": "Mendoza-Tinoco 2020",
        "ref": "R43"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Juhel 2024",
        "ref": "R25"
       },
       {
        "t": " (flood, Germany 2021, local disaster in a multi-regional model)"
       }
      ],
      [
       {
        "t": "Liu 2019",
        "ref": "R40"
       },
       {
        "t": " (sea ice, Liaoning)"
       }
      ],
      [
       {
        "t": "Jin 2020",
        "ref": "R23"
       },
       {
        "t": " (storm surge, Guangdong)"
       }
      ]
     ],
     [
      [
       {
        "t": "Sun 2024",
        "ref": "R56"
       },
       {
        "t": " (heat)"
       }
      ],
      [
       {
        "t": "Vismara 2026",
        "ref": "R68"
       },
       {
        "t": " (climate physical risks)"
       }
      ],
      [
       {
        "t": "Fahr 2024",
        "ref": "R10"
       },
       {
        "t": " (climate physical risks, working paper version of "
       },
       {
        "t": "Vismara 2026",
        "ref": "R68"
       },
       {
        "t": ")"
       }
      ],
      [
       {
        "t": "Hu",
        "ref": "R18"
       },
       {
        "t": " (World Bank) (flood + pandemic + export restrictions, methodological construct)"
       }
      ]
     ],
     [
      [
       {
        "t": "Juhel 2025",
        "ref": "R26"
       },
       {
        "t": " (thesis, local case + global scope)"
       }
      ]
     ]
    ]
   },
   {
    "method": "Hybrid MRIA / IO with optimisation",
    "cells": [
     null,
     [
      [
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": " (flood, Port of Rotterdam)"
       }
      ]
     ],
     [
      [
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": " (flood, EU-wide)"
       }
      ],
      [
       {
        "t": "Garcia-Hernandez & Brouwer 2020",
        "ref": "R13"
       },
       {
        "t": " (water supply)"
       }
      ],
      [
       {
        "t": "Koks 2019",
        "ref": "R31"
       },
       {
        "t": " (flood, EU)"
       }
      ],
      [
       {
        "t": "Oosterhaven & Tobben 2017",
        "ref": "R48"
       },
       {
        "t": " (flood, Germany, nonlinear programming)"
       }
      ]
     ],
     null,
     null
    ]
   },
   {
    "method": "CGE",
    "cells": [
     null,
     [
      [
       {
        "t": "Tan 2019",
        "ref": "R59"
       },
       {
        "t": " (rainstorm, Beijing)"
       }
      ]
     ],
     [
      [
       {
        "t": "Carrera 2015",
        "ref": "R04"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Dunne 2026",
        "ref": "R09"
       },
       {
        "t": " (flood, sea level rise, NUTS2)"
       }
      ],
      [
       {
        "t": "Parent 2023",
        "ref": "R51"
       },
       {
        "t": " (flood, county)"
       }
      ],
      [
       {
        "t": "Gao 2020",
        "ref": "R12"
       },
       {
        "t": " (typhoon-flood, Guangdong)"
       }
      ],
      [
       {
        "t": "Zhang 2021",
        "ref": "R74"
       },
       {
        "t": " (extreme climate events, China)"
       }
      ],
      [
       {
        "t": "Tanoue 2020",
        "ref": "R60"
       },
       {
        "t": " (flood, Thailand)"
       }
      ],
      [
       {
        "t": "Yang 2023",
        "ref": "R71"
       },
       {
        "t": " (flood, Hubei, traffic disruption)"
       }
      ],
      [
       {
        "t": "Knittel 2024",
        "ref": "R28"
       },
       {
        "t": " (flood, Europe, insurance)"
       }
      ],
      [
       {
        "t": "Koks, Carrera 2016",
        "ref": "R32"
       },
       {
        "t": " (Po basin, compared with ARIO and MRIA)"
       }
      ],
      [
       {
        "t": "Szewczyk 2020",
        "ref": "R57"
       },
       {
        "t": " (river and coastal floods, drought, windstorm, heat mortality"
       }
      ],
      [
       {
        "t": "EU regions)"
       }
      ]
     ],
     [
      [
       {
        "t": "Sun 2024",
        "ref": "R56"
       },
       {
        "t": " (heat, hybrid ARIO-CGE)"
       }
      ],
      [
       {
        "t": "Wang 2025",
        "ref": "R69"
       },
       {
        "t": " (recommended, not applied)"
       }
      ]
     ],
     null
    ]
   },
   {
    "method": "Flood footprint (hydrodynamic + IO)",
    "cells": [
     null,
     [
      [
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": " (waterlogging)"
       }
      ]
     ],
     [
      [
       {
        "t": "Jonkman 2008",
        "ref": "R24"
       },
       {
        "t": " (flood, Netherlands)"
       }
      ],
      [
       {
        "t": "Mendoza-Tinoco 2020",
        "ref": "R43"
       },
       {
        "t": " (flood, 23 regions)"
       }
      ],
      [
       {
        "t": "Zeng 2019",
        "ref": "R73"
       },
       {
        "t": " (flood, regional economy, hypothetical)"
       }
      ]
     ],
     null,
     null
    ]
   },
   {
    "method": "Empirical / survey loss models",
    "cells": [
     [
      [
       {
        "t": "Thieken 2008",
        "ref": "R61"
       },
       {
        "t": " (flood, property level)"
       }
      ]
     ],
     null,
     null,
     null,
     null
    ]
   },
   {
    "method": "Econometric (observed shocks)",
    "cells": [
     null,
     null,
     [
      [
       {
        "t": "Kashiwagi 2021",
        "ref": "R27"
       },
       {
        "t": " (hurricane, US firms)"
       }
      ]
     ],
     [
      [
       {
        "t": "Kunze 2021",
        "ref": "R33"
       },
       {
        "t": " (cyclones)"
       }
      ],
      [
       {
        "t": "NGFS 2026",
        "ref": "R46"
       },
       {
        "t": " (heatwaves, drought, floods, cyclones"
       }
      ],
      [
       {
        "t": "NiGEM macro model, slide deck)"
       }
      ]
     ],
     null
    ]
   },
   {
    "method": "Agent-based / network models",
    "cells": [
     null,
     null,
     [
      [
       {
        "t": "Colon 2020",
        "ref": "R05"
       },
       {
        "t": " (flood via roads, Tanzania)"
       }
      ],
      [
       {
        "t": "Inoue & Todo 2019",
        "ref": "R19"
       },
       {
        "t": " (artificial shocks, Japan)"
       }
      ],
      [
       {
        "t": "Li 2025",
        "ref": "R39"
       },
       {
        "t": " (water scarcity, China, network cascade on MRIO)"
       }
      ]
     ],
     [
      [
       {
        "t": "Otto 2017",
        "ref": "R49"
       },
       {
        "t": " (climate extremes)"
       }
      ],
      [
       {
        "t": "Willner 2018",
        "ref": "R70"
       },
       {
        "t": " (flood)"
       }
      ],
      [
       {
        "t": "Papadopoulos 2026",
        "ref": "R50"
       },
       {
        "t": " (river floods, firm-level global network)"
       }
      ]
     ],
     [
      [
       {
        "t": "Middelanis 2021",
        "ref": "R44"
       },
       {
        "t": " (hurricane, local shock to global)"
       }
      ],
      [
       {
        "t": "Naqvi & Monasterolo 2021",
        "ref": "R45"
       },
       {
        "t": " (food shock)"
       }
      ]
     ]
    ]
   },
   {
    "method": "Port and transport network models",
    "cells": [
     null,
     null,
     null,
     [
      [
       {
        "t": "Verschuur 2022",
        "ref": "R64"
       },
       {
        "t": " criticality (no hazard modelled)"
       }
      ],
      [
       {
        "t": "Verschuur 2023",
        "ref": "R67"
       },
       {
        "t": " Nat Clim (climate-related downtime)"
       }
      ],
      [
       {
        "t": "Verschuur 2023",
        "ref": "R66"
       },
       {
        "t": " multi-hazard (1,340 ports)"
       }
      ]
     ],
     [
      [
       {
        "t": "Verschuur 2020",
        "ref": "R63"
       },
       {
        "t": " (empirical, multi-scale)"
       }
      ],
      [
       {
        "t": "Verschuur 2022",
        "ref": "R65"
       },
       {
        "t": " framework (local, regional, global)"
       }
      ]
     ]
    ]
   },
   {
    "method": "Model comparisons and uncertainty",
    "cells": [
     null,
     null,
     [
      [
       {
        "t": "Avelino 2019",
        "ref": "R01"
       },
       {
        "t": " (flood, five IO variants)"
       }
      ],
      [
       {
        "t": "Koks, Carrera 2016",
        "ref": "R32"
       },
       {
        "t": " (Po basin: ARIO, MRIA, CGE)"
       }
      ],
      [
       {
        "t": "Bachner 2022",
        "ref": "R02"
       },
       {
        "t": " (floods, Austria: IO, CGE, agent-based)"
       }
      ],
      [
       {
        "t": "Hochrainer 2022",
        "ref": "R17"
       },
       {
        "t": " (same project)"
       }
      ],
      [
       {
        "t": "Jin 2020",
        "ref": "R23"
       },
       {
        "t": " (static vs dynamic IO)"
       }
      ],
      [
       {
        "t": "Juhel 2024",
        "ref": "R25"
       },
       {
        "t": " (ARIO robustness)"
       }
      ]
     ],
     null,
     [
      [
       {
        "t": "Juhel 2025",
        "ref": "R26"
       },
       {
        "t": " (thesis, uncertainty in propagation)"
       }
      ]
     ]
    ]
   },
   {
    "method": "Reviews and qualitative cascade analyses",
    "cells": [
     null,
     null,
     [
      [
       {
        "t": "Van Marle 2026",
        "ref": "R62"
       },
       {
        "t": " (heat, drought, flood, Netherlands)"
       }
      ],
      [
       {
        "t": "Niggli 2022",
        "ref": "R47"
       },
       {
        "t": " (concurrent heat and drought)"
       }
      ]
     ],
     [
      [
       {
        "t": "Becker 2018",
        "ref": "R03"
       },
       {
        "t": " (ports)"
       }
      ]
     ],
     [
      [
       {
        "t": "Lawrence 2020",
        "ref": "R35"
       }
      ],
      [
       {
        "t": "Dodman 2023",
        "ref": "R08"
       },
       {
        "t": " (IPCC AR6)"
       }
      ]
     ]
    ]
   }
  ],
  "counts": {
   "title": "Count of papers per method and scale",
   "header": [
    "Method family",
    "Local / event",
    "City / port region",
    "Regional / national",
    "Global",
    "Cross-scale or not specified",
    "Unique papers in row"
   ],
   "rows": [
    [
     "Depth-damage, catastrophe models (direct damage)",
     0,
     2,
     4,
     1,
     1,
     8
    ],
    [
     "Static IO / MRIO",
     0,
     2,
     9,
     4,
     1,
     15
    ],
    [
     "Supply-side (Ghosh) IO",
     0,
     0,
     2,
     0,
     0,
     2
    ],
    [
     "ARIO / dynamic IO",
     0,
     5,
     7,
     4,
     1,
     16
    ],
    [
     "Hybrid MRIA / IO with optimisation",
     0,
     1,
     4,
     0,
     0,
     4
    ],
    [
     "CGE",
     0,
     1,
     10,
     2,
     0,
     13
    ],
    [
     "Flood footprint (hydrodynamic + IO)",
     0,
     2,
     3,
     0,
     0,
     5
    ],
    [
     "Empirical / survey loss models",
     1,
     0,
     0,
     0,
     0,
     1
    ],
    [
     "Econometric (observed shocks)",
     0,
     0,
     1,
     2,
     0,
     3
    ],
    [
     "Agent-based / network models",
     0,
     0,
     3,
     3,
     2,
     8
    ],
    [
     "Port and transport network models",
     0,
     0,
     0,
     3,
     2,
     5
    ],
    [
     "Model comparisons and uncertainty",
     0,
     0,
     6,
     0,
     1,
     7
    ],
    [
     "Reviews and qualitative cascade analyses",
     0,
     0,
     2,
     1,
     2,
     5
    ],
    [
     "Unique papers in column",
     1,
     8,
     42,
     18,
     9,
     74
    ]
   ]
  },
  "countsNote": "Counts are papers per cell. A paper at two scales is counted in each cell but once in row and column totals. Counts reflect the library, not the literature. Updated 15 December 2026: R72-R76 added (Fahr 2024, Papadopoulos 2026, Hu World Bank, Szewczyk 2020, NGFS 2026); Fahr 2024 and Vismara 2026 are two versions of one research line."
 },
 "strengths": {
  "header": [
   "Method",
   "Simple, low data need",
   "Links between sectors",
   "Links between regions",
   "Recovery over time",
   "Prices and substitution",
   "Capacity limits",
   "Detailed hazard link (e.g. flood maps)",
   "Easy to explain",
   "Data needed",
   "Data effort"
  ],
  "rows": [
   {
    "method": "Simple ratios",
    "cells": [
     {
      "rating": "Strong",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "rough shortcut next to IO and CGE ("
       },
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Direct damage estimate plus an indirect-to-direct ratio from past events"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Low"
       }
      ]
     }
    ]
   },
   {
    "method": "Static IO (one region)",
    "cells": [
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": "; "
       },
       {
        "t": "Koks 2015",
        "ref": "R30"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "static, no recovery ("
       },
       {
        "t": "Wang 2025",
        "ref": "R69"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "linear, fixed coefficients ("
       },
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": "; "
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "same ("
       },
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": "; "
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "One regional or national IO / supply-use table; sector output and value added; direct damage or lost output per sector"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Low to medium"
       }
      ]
     }
    ]
   },
   {
    "method": "Multi-regional IO (MRIO)",
    "cells": [
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Wang 2025",
        "ref": "R69"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Wang 2025",
        "ref": "R69"
       },
       {
        "t": "; "
       },
       {
        "t": "Schulte in den Baeumen 2015",
        "ref": "R54"
       },
       {
        "t": "; "
       },
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": " spillovers"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "static ("
       },
       {
        "t": "Wang 2025",
        "ref": "R69"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "fixed coefficients ("
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "same ("
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Multi-region table (EXIOBASE, GTAP, Eora) or a regionalised national table; trade links between regions; damage per region and sector"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Medium"
       }
      ]
     }
    ]
   },
   {
    "method": "Price version (cost-push)",
    "cells": [
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "de Maximy 2024",
        "ref": "R06"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "multi-regional example ("
       },
       {
        "t": "de Maximy 2024",
        "ref": "R06"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "static ("
       },
       {
        "t": "de Maximy 2024",
        "ref": "R06"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "assumes full pass-through of damage into prices ("
       },
       {
        "t": "de Maximy 2024",
        "ref": "R06"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "IO table (Leontief inverse or its transpose); sector cost or price shocks"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Low to medium"
       }
      ]
     }
    ]
   },
   {
    "method": "Supply-side (Ghosh) IO",
    "cells": [
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Sieg 2019",
        "ref": "R55"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "coupled to a separate direct-damage model ("
       },
       {
        "t": "Sieg 2019",
        "ref": "R55"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "IO table read by rows (allocation coefficients); supply shortfall per sector; separate direct-damage model"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Low to medium"
       }
      ]
     }
    ]
   },
   {
    "method": "Flood footprint (hydro + IO)",
    "cells": [
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": "; "
       },
       {
        "t": "Jonkman 2008",
        "ref": "R24"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "Mendoza-Tinoco 2020",
        "ref": "R43"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "ARIO-based recovery ("
       },
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": "; "
       },
       {
        "t": "Mendoza-Tinoco 2020",
        "ref": "R43"
       },
       {
        "t": "; "
       },
       {
        "t": "Zeng 2019",
        "ref": "R73"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "adaptive behaviour via ARIO + BDI ("
       },
       {
        "t": "Mendoza-Tinoco 2020",
        "ref": "R43"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "stock-to-flow capital link ("
       },
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "hydrodynamic models ("
       },
       {
        "t": "Koks 2015",
        "ref": "R30"
       },
       {
        "t": "; "
       },
       {
        "t": "Jonkman 2008",
        "ref": "R24"
       },
       {
        "t": "; "
       },
       {
        "t": "Liu 2024",
        "ref": "R41"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "ARIO or MRIO data plus flood depth and extent maps, land use, asset values, depth-damage curves; hydrodynamic model and GIS link to sectors"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "High"
       }
      ]
     }
    ]
   },
   {
    "method": "ARIO / dynamic IO",
    "cells": [
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Hallegatte 2008",
        "ref": "R14"
       },
       {
        "t": "; "
       },
       {
        "t": "Fang 2026",
        "ref": "R11"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "Fang 2026",
        "ref": "R11"
       },
       {
        "t": "; "
       },
       {
        "t": "Mendoza-Tinoco 2020",
        "ref": "R43"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Hallegatte 2008",
        "ref": "R14"
       },
       {
        "t": "; "
       },
       {
        "t": "Jenkins 2013",
        "ref": "R21"
       },
       {
        "t": "; "
       },
       {
        "t": "Fang 2026",
        "ref": "R11"
       },
       {
        "t": "; "
       },
       {
        "t": "Li 2013",
        "ref": "R38"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "imports, overproduction, rationing ("
       },
       {
        "t": "Hallegatte 2008",
        "ref": "R14"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "production capacity ("
       },
       {
        "t": "Hallegatte 2008",
        "ref": "R14"
       },
       {
        "t": "; "
       },
       {
        "t": "Jenkins 2013",
        "ref": "R21"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "IO table plus sector capital stock, inventories, import shares; damage per sector over time; recovery speed, reconstruction demand, rationing rules (often assumed)"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Medium to high"
       }
      ]
     }
    ]
   },
   {
    "method": "Hybrid MRIA",
    "cells": [
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "interregional trade-offs ("
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "no recovery path reported in library (judgment)"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "LP reallocation ("
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "LP constraints ("
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       },
       {
        "t": "; "
       },
       {
        "t": "Garcia-Hernandez & Brouwer 2020",
        "ref": "R13"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Multiregional supply-use table with trade and production constraints; damage per region and sector; substitution and capacity limits"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "High"
       }
      ]
     }
    ]
   },
   {
    "method": "CGE",
    "cells": [
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Carrera 2015",
        "ref": "R04"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Carrera 2015",
        "ref": "R04"
       },
       {
        "t": "; "
       },
       {
        "t": "Sun 2024",
        "ref": "R56"
       },
       {
        "t": "; "
       },
       {
        "t": "Dunne 2026",
        "ref": "R09"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "depends on dynamic vs static version (judgment)"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Carrera 2015",
        "ref": "R04"
       },
       {
        "t": "; "
       },
       {
        "t": "Wang 2025",
        "ref": "R69"
       },
       {
        "t": "; "
       },
       {
        "t": "Koks & Thissen 2016",
        "ref": "R29"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "coupled to spatial damage assessment ("
       },
       {
        "t": "Carrera 2015",
        "ref": "R04"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Social accounting matrix or GTAP database; damage per sector; elasticities of substitution (often from literature)"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "High"
       }
      ]
     }
    ]
   },
   {
    "method": "Agent-based / network models",
    "cells": [
     {
      "rating": "Weak",
      "why": [
       {
        "t": "firm network data needed ("
       },
       {
        "t": "Inoue & Todo 2019",
        "ref": "R19"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Otto 2017",
        "ref": "R49"
       },
       {
        "t": "; "
       },
       {
        "t": "Middelanis 2021",
        "ref": "R44"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "Otto 2017",
        "ref": "R49"
       },
       {
        "t": "; "
       },
       {
        "t": "Willner 2018",
        "ref": "R70"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "daily time steps ("
       },
       {
        "t": "Otto 2017",
        "ref": "R49"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "daily prices, inventories ("
       },
       {
        "t": "Otto 2017",
        "ref": "R49"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "inventories ("
       },
       {
        "t": "Otto 2017",
        "ref": "R49"
       },
       {
        "t": "); no capacity source checked"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "driven by global flood simulations ("
       },
       {
        "t": "Willner 2018",
        "ref": "R70"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Weak",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Firm-level or sector-level trade network (daily prices and inventories in Acclimate; real supplier links for firm models); shocks per agent; behavioural rules. Data often restricted or paid"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "High"
       }
      ]
     }
    ]
   },
   {
    "method": "Econometric (observed shocks)",
    "cells": [
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "IO coefficients used ("
       },
       {
        "t": "Kunze 2021",
        "ref": "R33"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Strong",
      "why": [
       {
        "t": "real supply-chain ties ("
       },
       {
        "t": "Kashiwagi 2021",
        "ref": "R27"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Not covered",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "sector-weighted cyclone damage ("
       },
       {
        "t": "Kunze 2021",
        "ref": "R33"
       },
       {
        "t": ")"
       }
      ]
     },
     {
      "rating": "Partly",
      "why": [
       {
        "t": "my judgment, no source in library"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Firm or sector panel data before and after real events; event hazard data; enough past events"
       }
      ]
     },
     {
      "rating": "",
      "why": [
       {
        "t": "Medium"
       }
      ]
     }
    ]
   }
  ]
 },
 "references": [
  {
   "id": "R01",
   "cite": "Avelino 2019",
   "full": "Avelino, A. F. T., & Dall'erba, S. (2019). Comparing the economic impact of natural disasters generated by different input-output models: An application to the 2007 Chehalis River flood (WA). Risk Analysis, 39(1), 85-104.",
   "year": "2019",
   "hazard": "River flood (Chehalis 2007, Washington State)",
   "model": "Compares single-region IO variants: Leontief, rebalancing algorithms, sequential interindustry model, dynamic inoperability IO (and inventory version)",
   "scale": "Regional (three rural counties)",
   "family": "Model comparisons / uncertainty",
   "source": "Journal article",
   "link": "https://doi.org/10.1111/risa.13006",
   "linkLabel": "Abstract"
  },
  {
   "id": "R02",
   "cite": "Bachner 2022",
   "full": "Bachner, G., Knittel, N., Poledna, S., Hochrainer-Stigler, S., Reiter, K., & Pflug, G. (2022). Revealing the indirect risks of flood events: A multi-model assessment for Austria.",
   "year": "2022",
   "hazard": "Floods (Austria)",
   "model": "IO + CGE (WEGDYN-AT/COIN) + agent-based model, three-model comparison",
   "scale": "National (Austria)",
   "family": "Model comparisons / uncertainty",
   "source": "Working paper / report",
   "link": "https://scholar.google.com/scholar?q=Bachner%2C%20G.%2C%20Knittel%2C%20N.%2C%20Poledna%2C%20S.%2C%20Hochrainer-Stigler%2C%20S.%2C%20Reiter%2C%20K.%2C%20%26%20Pflug%2C%20G.%20%282022%29.%20Revealing%20the%20indirect%20risks%20of%20flood%20events%3A%20A%20multi-model%20assessment%20for%20Austria.",
   "linkLabel": "Search"
  },
  {
   "id": "R03",
   "cite": "Becker 2018",
   "full": "Becker, A., Ng, A. K. Y., McEvoy, D., & Mullett, J. (2018). Implications of climate change for shipping: Ports and supply chains. WIREs Climate Change, 9(2).",
   "year": "2018",
   "hazard": "Storms, surge, sea level rise (ports)",
   "model": "Review, no quantitative model; notes indirect costs to supply chains",
   "scale": "Global",
   "family": "Review / qualitative",
   "source": "Journal review",
   "link": "https://doi.org/10.1002/wcc.508",
   "linkLabel": "Abstract"
  },
  {
   "id": "R04",
   "cite": "Carrera 2015",
   "full": "Carrera, L., et al. (2015). Assessing direct and indirect economic impacts of a flood event through the integration of spatial and computable general equilibrium modelling. Environmental Modelling & Software, 63, 109-122.",
   "year": "2015",
   "hazard": "River flood (Po, Italy, 2000)",
   "model": "Spatial damage assessment + regionally calibrated sub-national CGE",
   "scale": "Sub-national + national",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.envsoft.2014.09.016",
   "linkLabel": "Abstract"
  },
  {
   "id": "R05",
   "cite": "Colon 2020",
   "full": "Colon, C., Hallegatte, S., & Rozenberg, J. (2020). Criticality analysis of a country's transport network via an agent-based supply chain model. Nature Sustainability, 4(3), 209-215.",
   "year": "2020",
   "hazard": "Floods hitting road infrastructure (Tanzania)",
   "model": "Agent-based transport + supply chain model (firm behaviour, transport network layer)",
   "scale": "National (Tanzania)",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41893-020-00649-4",
   "linkLabel": "Abstract"
  },
  {
   "id": "R06",
   "cite": "de Maximy 2024",
   "full": "de Maximy, F., Pouderoux, V., & Le Guenedal, T. (2024). Modeling direct and indirect climate-related physical risks. SSRN.",
   "year": "2024",
   "hazard": "Multiple climate extremes (tropical cyclone example)",
   "model": "Reviews IO-based diffusion models (price, ARIO); worked example of the price (cost-push) version",
   "scale": "Global",
   "family": "Static IO / MRIO",
   "source": "Working paper",
   "link": "https://doi.org/10.2139/ssrn.4792467",
   "linkLabel": "Abstract"
  },
  {
   "id": "R07",
   "cite": "Di Noia 2025",
   "full": "Di Noia, J., Caiani, A., Cesarini, L., Arosio, M., & Monteleone, B. (2025). A high resolution input-output model to assess the economic impact of floods. Journal of Economic Behavior & Organization, 230, 106896.",
   "year": "2025",
   "hazard": "River flood (Emilia-Romagna, Italy 2023)",
   "model": "Georeferenced inter-regional IO with plant-level data aligned to inundation maps",
   "scale": "Regional + national (Italy)",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.jebo.2025.106896",
   "linkLabel": "Abstract"
  },
  {
   "id": "R08",
   "cite": "Dodman 2023",
   "full": "Dodman, D., et al. (2023). Cities, settlements and key infrastructure. In Climate Change 2022: Impacts, Adaptation and Vulnerability (pp. 907-1040). Cambridge University Press (IPCC AR6 WGII, Ch. 6).",
   "year": "2023",
   "hazard": "Floods, storms, heat (infrastructure)",
   "model": "Assessment of cascading-impact evidence; no model",
   "scale": "Global / cross-scale",
   "family": "Review / qualitative",
   "source": "Assessment report",
   "link": "https://doi.org/10.1017/9781009325844.008",
   "linkLabel": "Abstract"
  },
  {
   "id": "R09",
   "cite": "Dunne 2026",
   "full": "Dunne, S. M., Chatzivasileiadis, T., Ivanova, O., & Filatova, T. (2026). Climate-driven flooding widens economic inequalities across EU regions. Scientific Reports, 16(1).",
   "year": "2026",
   "hazard": "River floods + sea level rise (EU, to 2100)",
   "model": "Empirical dynamic CGE disaggregated to NUTS2 regions",
   "scale": "Regional (NUTS2, EU-wide)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41598-026-58068-y",
   "linkLabel": "Abstract"
  },
  {
   "id": "R10",
   "cite": "Fahr 2024",
   "full": "Fahr, S., Senner, R., & Vismara, A. (2024). The globalization of climate change: amplification of climate-related physical risks through input-output linkages. ECB Working Paper No 2942, European Central Bank. https://econpapers.repec.org/RePEc:ecb:ecbwps:20242942",
   "year": "2024",
   "hazard": "Climate physical risks (country GDP-at-risk, RCP 8.5, 2050); no specific hazard named on the ECB page",
   "model": "Global input-output model (OECD ICIO tables) shocked with direct GDP-at-risk losses; bottom-up market allocation with input-sourcing reallocation",
   "scale": "Global (euro area focus)",
   "family": "ARIO / dynamic IO",
   "source": "Working paper",
   "link": "https://econpapers.repec.org/RePEc:ecb:ecbwps:20242942",
   "linkLabel": "Working paper"
  },
  {
   "id": "R11",
   "cite": "Fang 2026",
   "full": "Fang, D., et al. (2026). Stress-testing the cascading economic impacts of urban flooding across 306 Chinese cities. Nature Cities, 3(1), 89-101.",
   "year": "2026",
   "hazard": "Fluvial flood (10 to 500-year return periods)",
   "model": "Flood risk-extended MRIO (modified ARIO, dynamic recovery), city by city; tailored depth-damage curves for direct damage",
   "scale": "City + national ripples",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s44284-025-00372-1",
   "linkLabel": "Abstract"
  },
  {
   "id": "R12",
   "cite": "Gao 2020",
   "full": "Gao, Z., Geddes, R. R., & Ma, T. (2020). Direct and indirect economic losses using typhoon-flood disaster analysis: An application to Guangdong Province, China. Sustainability, 12(21), 8980.",
   "year": "2020",
   "hazard": "Typhoon-induced flooding (Guangdong)",
   "model": "AHP + GIS risk assessment gives direct impacts; CGE model simulates indirect losses (GDP, income, consumption, sector output, prices, labour movement)",
   "scale": "Regional (Guangdong Province)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.3390/su12218980",
   "linkLabel": "Abstract"
  },
  {
   "id": "R13",
   "cite": "Garcia-Hernandez & Brouwer 2020",
   "full": "Garcia-Hernandez, J. A., & Brouwer, R. (2020). A multiregional input-output optimization model to assess impacts of water supply disruptions under climate change on the Great Lakes economy. Economic Systems Research, 33(4), 509-535.",
   "year": "2020",
   "hazard": "Water supply disruption (climate change)",
   "model": "MRIO with optimisation",
   "scale": "Regional (Great Lakes)",
   "family": "Hybrid MRIA / IO with optimisation",
   "source": "Journal article",
   "link": "https://doi.org/10.1080/09535314.2020.1805414",
   "linkLabel": "Abstract"
  },
  {
   "id": "R14",
   "cite": "Hallegatte 2008",
   "full": "Hallegatte, S. (2008). An adaptive regional input-output model and its application to the assessment of the economic cost of Katrina. Risk Analysis, 28(3), 779-799.",
   "year": "2008",
   "hazard": "Hurricane Katrina (New Orleans landfall 2005)",
   "model": "ARIO: adaptive regional IO; production capacity changes from capital losses plus adaptive behaviour (imports, overproduction, rationing)",
   "scale": "Regional (Louisiana)",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1111/j.1539-6924.2008.01046.x",
   "linkLabel": "Abstract"
  },
  {
   "id": "R15",
   "cite": "Hallegatte 2010",
   "full": "Hallegatte, S., et al. (2010). Assessing climate change impacts, sea level rise and storm surge risk in port cities: a case study on Copenhagen. Climatic Change, 104(1), 113-137.",
   "year": "2010",
   "hazard": "Storm surge, sea level rise, flood",
   "model": "ARIO (Hallegatte version), dynamic recovery",
   "scale": "City (Copenhagen)",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1007/s10584-010-9978-3",
   "linkLabel": "Abstract"
  },
  {
   "id": "R16",
   "cite": "HAZUS (FEMA 2025)",
   "full": "[Authors missing] (2025). Hazus Flood Model Technical Manual. FEMA.",
   "year": "2025",
   "hazard": "Riverine + coastal flood",
   "model": "Depth-damage direct modules + IO-based indirect economic loss module (business interruption)",
   "scale": "National (US), census-block resolution",
   "family": "Depth-damage / catastrophe models",
   "source": "Technical manual",
   "link": "https://scholar.google.com/scholar?q=%20%282025%29.%20Hazus%20Flood%20Model%20Technical%20Manual.%20FEMA.",
   "linkLabel": "Search"
  },
  {
   "id": "R17",
   "cite": "Hochrainer 2022",
   "full": "Hochrainer-Stigler, S., Poledna, S., Knittel, N., Bachner, G., & Reiter, K. (2022). Modelling the indirect impacts of flood risks in Austria.",
   "year": "2022",
   "hazard": "Large-scale flooding in Austria (up to 1/1000-year scenarios)",
   "model": "Same three macro models (IO, CGE, ABM), summary results",
   "scale": "National (Austria)",
   "family": "Model comparisons / uncertainty",
   "source": "Technical report",
   "link": "https://scholar.google.com/scholar?q=Hochrainer-Stigler%2C%20S.%2C%20Poledna%2C%20S.%2C%20Knittel%2C%20N.%2C%20Bachner%2C%20G.%2C%20%26%20Reiter%2C%20K.%20%282022%29.%20Modelling%20the%20indirect%20impacts%20of%20flood%20risks%20in%20Austria.",
   "linkLabel": "Search"
  },
  {
   "id": "R18",
   "cite": "Hu (World Bank)",
   "full": "Hu, Wang, Huo, Yang, Guan, Brenton, & Chemutai (n.d.). Assessing the economic impacts of a perfect storm of extreme weather, pandemic control and deglobalization: a methodological construct. World Bank. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/744851623848784106",
   "year": "",
   "hazard": "Compound: flood + pandemic control + deglobalization / export restrictions",
   "model": "Agent-based, ARIO-based compound-hazard impact model with cross-regional supplier substitution",
   "scale": "Global (closed multi-regional economy)",
   "family": "ARIO / dynamic IO",
   "source": "Working paper / report",
   "link": "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/744851623848784106",
   "linkLabel": "Report page"
  },
  {
   "id": "R19",
   "cite": "Inoue & Todo 2019",
   "full": "Inoue, H., & Todo, Y. (2019). Propagation of negative shocks across nation-wide firm networks. PLoS ONE, 14(3), e0213648.",
   "year": "2019",
   "hazard": "Artificial disaster shocks (Japan)",
   "model": "Agent-based simulation on the real nationwide firm supply-chain network (modified Hallegatte ARIO logic at firm level)",
   "scale": "National (Japan)",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1371/journal.pone.0213648",
   "linkLabel": "Abstract"
  },
  {
   "id": "R20",
   "cite": "Ivars Chapter 1",
   "full": "Ivars, E. (n.d.). Chapter 1: Introduction (draft).",
   "year": "",
   "hazard": "Floods (planned: multi-hazard)",
   "model": "Planned: coupled MRIO + GIS + system dynamics",
   "scale": "City (coastal cities)",
   "family": "Project document",
   "source": "Own draft",
   "link": "",
   "linkLabel": ""
  },
  {
   "id": "R21",
   "cite": "Jenkins 2013",
   "full": "Jenkins, K. (2013). Indirect economic losses of drought under future projections of climate change: a case study for Spain. Natural Hazards, 69(3), 1967-1986.",
   "year": "2013",
   "hazard": "Drought (climate scenarios)",
   "model": "ARIO, dynamic, time-stepped below yearly resolution",
   "scale": "Regional (Spain)",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1007/s11069-013-0788-6",
   "linkLabel": "Abstract"
  },
  {
   "id": "R22",
   "cite": "Jiang 2023",
   "full": "Jiang, X., Lin, Y., & Yang, L. (2023). A simulation-based approach for assessing regional and industrial flood vulnerability using mixed-MRIO model: A case study of Hubei Province, China. Journal of Environmental Management, 339, 117845.",
   "year": "2023",
   "hazard": "Flood (Hubei 2020, 50-year return period)",
   "model": "Mixed multiregional IO with supply-side output constraints, multi-scenario",
   "scale": "Provincial (Hubei, 16 regions)",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.jenvman.2023.117845",
   "linkLabel": "Abstract"
  },
  {
   "id": "R23",
   "cite": "Jin 2020",
   "full": "Jin, X., Sumaila, U. R., & Yin, K. (2020). Direct and indirect loss evaluation of storm surge disaster based on static and dynamic input-output models. Sustainability, 12(18), 7347.",
   "year": "2020",
   "hazard": "Storm surge (Guangdong)",
   "model": "Static IO and dynamic IO, compared",
   "scale": "Provincial (Guangdong)",
   "family": "Model comparisons / uncertainty",
   "source": "Journal article",
   "link": "https://doi.org/10.3390/su12187347",
   "linkLabel": "Abstract"
  },
  {
   "id": "R24",
   "cite": "Jonkman 2008",
   "full": "Jonkman, S. N., et al. (2008). Integrated hydrodynamic and economic modelling of flood damage in the Netherlands. Ecological Economics.",
   "year": "2008",
   "hazard": "Major flood (Netherlands)",
   "model": "Integrated hydrodynamic + spatial (GIS) + extended IO model with spatial dimension",
   "scale": "National",
   "family": "Flood footprint (hydrodynamic + IO)",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.ecolecon.2007.12.022",
   "linkLabel": "Abstract"
  },
  {
   "id": "R25",
   "cite": "Juhel 2024",
   "full": "Juhel, S., Delahais, A., & Viguie, V. (2024). Evaluating the robustness of the ARIO model for a local disaster: 2021 flooding in Germany. Environmental Research: Infrastructure and Sustainability, 4(4), 045003.",
   "year": "2024",
   "hazard": "River flood (Germany 2021)",
   "model": "ARIO (BoARIO implementation): robustness and sensitivity analysis",
   "scale": "Multi-regional (Germany + Europe), local disaster",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1088/2634-4505/ad8375",
   "linkLabel": "Abstract"
  },
  {
   "id": "R26",
   "cite": "Juhel 2025",
   "full": "Juhel, S. (2025). Uncertainties in modelling the propagation of indirect climate change costs via supply chains. Doctoral thesis.",
   "year": "2025",
   "hazard": "Weather and climate disasters, mainly river floods (global RCP8.5 ensemble; Germany 2021 case)",
   "model": "ARIO via BoARIO on MRIO tables (EXIOBASE 3); uncertainty analysis of propagation",
   "scale": "Local case + global scope",
   "family": "Model comparisons / uncertainty",
   "source": "Thesis",
   "link": "https://doi.org/10.70675/cb4449b5z353fz483ezb8c5zf47de8f5a937",
   "linkLabel": "Abstract"
  },
  {
   "id": "R27",
   "cite": "Kashiwagi 2021",
   "full": "Kashiwagi, Y., Todo, Y., & Matous, P. (2021). Propagation of economic shocks through global supply chains: Evidence from Hurricane Sandy. Review of International Economics, 29(5), 1186-1220.",
   "year": "2021",
   "hazard": "Hurricane Sandy (2012, US)",
   "model": "Econometric firm-level panel with actual supply-chain ties (no IO table)",
   "scale": "National (US firms), global links",
   "family": "Econometric (observed shocks)",
   "source": "Journal article",
   "link": "https://doi.org/10.1111/roie.12541",
   "linkLabel": "Abstract"
  },
  {
   "id": "R28",
   "cite": "Knittel 2024",
   "full": "Knittel, N., Tesselaar, M., Botzen, W. J. W., Bachner, G., & Tiggeloven, T. (2024). Who bears the indirect costs of flood risk? An economy-wide assessment of different insurance systems in Europe under climate change. Economic Systems Research, 36(1), 131-160.",
   "year": "2024",
   "hazard": "River flood risk 2050 (EU + UK)",
   "model": "Multi-regional CGE coupled to a partial-equilibrium flood insurance model on a catastrophe risk model",
   "scale": "Regional / Europe-wide",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1080/09535314.2023.2272211",
   "linkLabel": "Abstract"
  },
  {
   "id": "R29",
   "cite": "Koks & Thissen 2016",
   "full": "Koks, E. E., & Thissen, M. (2016). A multiregional impact assessment model for disaster analysis. Economic Systems Research, 28(4), 429-449.",
   "year": "2016",
   "hazard": "Large-scale flood (Port of Rotterdam / EU scenarios)",
   "model": "Multiregional impact assessment (MRIA): linear programming + multiregional supply-use (IO)",
   "scale": "Regional (EU-wide), including port region",
   "family": "Hybrid MRIA / IO with optimisation",
   "source": "Journal article",
   "link": "https://doi.org/10.1080/09535314.2016.1232701",
   "linkLabel": "Abstract"
  },
  {
   "id": "R30",
   "cite": "Koks 2015",
   "full": "Koks, E. E., Bockarjova, M., de Moel, H., & Aerts, J. C. J. H. (2015). Integrated direct and indirect flood risk modeling: Development and sensitivity analysis. Risk Analysis, 35(5), 882-900.",
   "year": "2015",
   "hazard": "River flood (port region Rotterdam, 6 return periods)",
   "model": "Hybrid IO + ARIO recovery model; Cobb-Douglas stock-to-flow conversion; depth-damage direct damage",
   "scale": "Local / city",
   "family": "Flood footprint (hydrodynamic + IO)",
   "source": "Journal article",
   "link": "https://doi.org/10.1111/risa.12300",
   "linkLabel": "Abstract"
  },
  {
   "id": "R31",
   "cite": "Koks 2019",
   "full": "Koks, E. E., Thissen, M., Alfieri, L., de Moel, H., Feyen, L., Jongman, B., & Aerts, J. C. J. H. (2019). The macroeconomic impacts of future river flooding in Europe. Environmental Research Letters, 14(8), 084042.",
   "year": "2019",
   "hazard": "River floods (Europe, current and future warming)",
   "model": "MRIA: multiregional impact assessment with supply- and demand-side propagation, alternative supplier substitution",
   "scale": "Continental (EU)",
   "family": "Hybrid MRIA / IO with optimisation",
   "source": "Journal article",
   "link": "https://doi.org/10.1088/1748-9326/ab3306",
   "linkLabel": "Abstract"
  },
  {
   "id": "R32",
   "cite": "Koks, Carrera 2016",
   "full": "Koks, E. E., Carrera, L., Jonkeren, O., Aerts, J. C. J. H., Husby, T. G., Thissen, M., Standardi, G., & Mysiak, J. (2016). Regional disaster impact analysis: comparing input-output and computable general equilibrium models. Natural Hazards and Earth System Sciences, 16(8), 1911-1924.",
   "year": "2016",
   "hazard": "Two flood scenarios, Po River basin (Italy)",
   "model": "Compares ARIO, MRIA (hybrid IO) and a regional CGE (IEES)",
   "scale": "Regional (Po basin) + national",
   "family": "Model comparisons / uncertainty",
   "source": "Journal article",
   "link": "https://doi.org/10.5194/nhess-16-1911-2016",
   "linkLabel": "Abstract"
  },
  {
   "id": "R33",
   "cite": "Kunze 2021",
   "full": "Kunze, S. (2021). Unraveling the effects of tropical cyclones on economic sectors worldwide: Direct and indirect impacts. Environmental and Resource Economics, 78(4), 545-569.",
   "year": "2021",
   "hazard": "Tropical cyclones (worldwide, 1970-2015)",
   "model": "Econometric panel with sector-exposure-weighted cyclone damage + IO-coefficient analysis",
   "scale": "Global (econometric)",
   "family": "Econometric (observed shocks)",
   "source": "Journal article",
   "link": "https://doi.org/10.1007/s10640-021-00541-5",
   "linkLabel": "Abstract"
  },
  {
   "id": "R34",
   "cite": "Kuyer & Gottlieb 2025",
   "full": "Kuyer, J., & Gottlieb, I. (2025). Indirect climate risk in financial analysis. https://www.oxfordeconomics.com/resource/indirect-climate-risk-in-financial-analysis/",
   "year": "2025",
   "hazard": "Climate hazards (weather shocks via suppliers)",
   "model": "Output-weighted MRIO-style upstream risk scoring",
   "scale": "Global",
   "family": "Static IO / MRIO",
   "source": "White paper (grey literature)",
   "link": "https://www.oxfordeconomics.com/resource/indirect-climate-risk-in-financial-analysis/",
   "linkLabel": "Report page"
  },
  {
   "id": "R35",
   "cite": "Lawrence 2020",
   "full": "Lawrence, J., Blackett, P., & Cradock-Henry, N. A. (2020). Cascading climate change impacts and implications. Climate Risk Management, 29, 100234.",
   "year": "2020",
   "hazard": "Rainfall, sea level rise, drought",
   "model": "Qualitative + network and systems analysis",
   "scale": "Cross-sector",
   "family": "Review / qualitative",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.crm.2020.100234",
   "linkLabel": "Abstract"
  },
  {
   "id": "R36",
   "cite": "Lenzen 2019",
   "full": "Lenzen, M., Malik, A., Kenway, S., Daniels, P., Lam, K. L., & Geschke, A. (2019). Economic damage and spillovers from a tropical cyclone. Natural Hazards and Earth System Sciences, 19(1), 137-151.",
   "year": "2019",
   "hazard": "Tropical Cyclone Debbie (Australia 2017)",
   "model": "Highly disaggregated MRIO (IELab framework)",
   "scale": "National + regional (Australia)",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.5194/nhess-19-137-2019",
   "linkLabel": "Abstract"
  },
  {
   "id": "R37",
   "cite": "Li & Lenzen 2025",
   "full": "Lenzen, M., & Li, M. (2025). Climate change triggers supply-chain losses that substantially exceed direct damages. Research Square (preprint).",
   "year": "2025",
   "hazard": "Climate-induced production disruptions (heat, floods)",
   "model": "MRIO with production-flexibility data, cascading across regions and sectors",
   "scale": "Global",
   "family": "Static IO / MRIO",
   "source": "Preprint",
   "link": "https://doi.org/10.21203/rs.3.rs-7012657/v1",
   "linkLabel": "Abstract"
  },
  {
   "id": "R38",
   "cite": "Li 2013",
   "full": "Li, J., Crawford-Brown, D., Syddall, M., & Guan, D. (2013). Modeling imbalanced economic recovery following a natural disaster using input-output analysis. Risk Analysis, 33(10), 1908-1923.",
   "year": "2013",
   "hazard": "Hypothetical flood (London, scenario around 2020)",
   "model": "IO with basic dynamic inequalities (BDI) linked to a macro-econometric model; rationing schemes",
   "scale": "Regional (London)",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1111/risa.12040",
   "linkLabel": "Abstract"
  },
  {
   "id": "R39",
   "cite": "Li 2025",
   "full": "Li, J., Liu, M., Shan, Y., Yang, J., Fang, W., Ma, Z., & Bi, J. (2025). Mapping the water-economic cascading risks within a multilayer network of supply chains in China. Environmental Science & Technology, 59(16), 7960-7972.",
   "year": "2025",
   "hazard": "Sudden water scarcity (drought-type shock)",
   "model": "Multilayer network cascade model on a Chinese MRIO table (31 provinces x 42 sectors, 1,302 nodes); threshold-based node failure with a water-related failure threshold; nine adaptation scenarios",
   "scale": "National (provinces and sectors)",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1021/acs.est.5c01545",
   "linkLabel": "Abstract"
  },
  {
   "id": "R40",
   "cite": "Liu 2019 (sea ice)",
   "full": "Liu, X., Yuan, S., Chen, Z., Song, L., Ma, Y., Wang, C., & Wu, J. (2019). Assessing the indirect economic losses of sea ice disasters: An adaptive regional input-output modeling approach. International Journal of Offshore and Polar Engineering, 29(4), 415-420.",
   "year": "2019",
   "hazard": "Sea ice disaster (Liaoning)",
   "model": "Adaptive regional IO (ARIO)",
   "scale": "Regional (Liaoning)",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.17736/ijope.2019.ik04",
   "linkLabel": "Abstract"
  },
  {
   "id": "R41",
   "cite": "Liu 2024",
   "full": "Liu, K., et al. (2024). Quantifying the direct and indirect impacts of urban waterlogging using input-output analysis. Journal of Environmental Management, 352, 120068.",
   "year": "2024",
   "hazard": "Urban waterlogging (pluvial flood, return periods), Beijing",
   "model": "InfoWorks ICM hydrodynamic + single-region IO, with MRIO for spillovers",
   "scale": "City + regional spillovers",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.jenvman.2024.120068",
   "linkLabel": "Abstract"
  },
  {
   "id": "R42",
   "cite": "Lyu 2023",
   "full": "Lyu, Y., Xiang, Y., & Wang, D. (2023). Evaluating indirect economic losses from flooding using input-output analysis: An application to China's Jiangxi Province. International Journal of Environmental Research and Public Health, 20(5), 4509.",
   "year": "2023",
   "hazard": "Flood (Jiangxi 2020 flood season)",
   "model": "Regional IO, MRIO, dynamic structural decomposition analysis",
   "scale": "Provincial + inter-regional spillovers (China)",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.3390/ijerph20054509",
   "linkLabel": "Abstract"
  },
  {
   "id": "R43",
   "cite": "Mendoza-Tinoco 2020",
   "full": "Mendoza-Tinoco, D., et al. (2020). Flood footprint assessment: A multiregional case of 2009 Central European floods. Risk Analysis, 40(8), 1612-1631.",
   "year": "2020",
   "hazard": "Fluvial flood (2009 Central European floods, Danube)",
   "model": "Flood footprint: dynamic multiregional IO built on ARIO + BDI, extended with a capital matrix for recovery strategies",
   "scale": "Multiregional (23 regions in Austria, Czech Republic, Germany)",
   "family": "Flood footprint (hydrodynamic + IO)",
   "source": "Journal article",
   "link": "https://doi.org/10.1111/risa.13497",
   "linkLabel": "Abstract"
  },
  {
   "id": "R44",
   "cite": "Middelanis 2021",
   "full": "Middelanis, R., Willner, S. N., Otto, C., Kuhla, K., Quante, L., & Levermann, A. (2021). Wave-like global economic ripple response to Hurricane Sandy. Environmental Research Letters, 16(12), 124049.",
   "year": "2021",
   "hazard": "Hurricane Sandy (2012, US)",
   "model": "Acclimate; three-phase wave-like global consumption ripple, >7,000 sector agents",
   "scale": "Global (from a local shock)",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1088/1748-9326/ac39c0",
   "linkLabel": "Abstract"
  },
  {
   "id": "R45",
   "cite": "Naqvi & Monasterolo 2021",
   "full": "Naqvi, A., & Monasterolo, I. (2021). Assessing the cascading impacts of natural disasters in a multi-layer behavioral network framework. Scientific Reports, 11(1), 20146.",
   "year": "2021",
   "hazard": "Food-production shock (climate-led disaster)",
   "model": "Multi-layer behavioral network model, supply-side production + demand-side household layers",
   "scale": "Regional / theoretical",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41598-021-99343-4",
   "linkLabel": "Abstract"
  },
  {
   "id": "R46",
   "cite": "NGFS 2026",
   "full": "NGFS (2026). Scenario analysis of the impacts of acute physical shocks. Network for Greening the Financial System. https://www.ngfs.net/system/files/2026-07/NGFS%20Presentation%20Scenario%20analysis%20of%20the%20impacts%20of%20acute%20physical%20shocks.pdf",
   "year": "2026",
   "hazard": "Acute hazards: heatwaves, droughts, floods, cyclones (stylised El Nino narrative, shocks 2025-2030)",
   "model": "Short-term scenario analysis with NiGEM (semi-structural global macroeconomic model), calibrated from NGFS Phase IV",
   "scale": "Global, with regional variance (euro area, India, UK, US, Brazil, Oceania)",
   "family": "Econometric (observed shocks)",
   "source": "Slide presentation (grey literature)",
   "link": "https://www.ngfs.net/system/files/2026-07/NGFS%20Presentation%20Scenario%20analysis%20of%20the%20impacts%20of%20acute%20physical%20shocks.pdf",
   "linkLabel": "Slides (PDF)"
  },
  {
   "id": "R47",
   "cite": "Niggli 2022",
   "full": "Niggli, L., Huggel, C., Muccione, V., Neukom, R., & Salzmann, N. (2022). Towards improved understanding of cascading and interconnected risks from concurrent weather extremes: Analysis of historical heat and drought extreme events. PLOS Climate, 1(8), e0000057.",
   "year": "2022",
   "hazard": "Concurrent heat + drought extremes (8 historical events)",
   "model": "Qualitative review; direct, cascading and indirect impact paths visualised",
   "scale": "Regional (Europe, Africa, Australia)",
   "family": "Review / qualitative",
   "source": "Journal article",
   "link": "https://doi.org/10.1371/journal.pclm.0000057",
   "linkLabel": "Abstract"
  },
  {
   "id": "R48",
   "cite": "Oosterhaven & Tobben 2017",
   "full": "Oosterhaven, J., & Tobben, J. (2017). Wider economic impacts of heavy flooding in Germany: a non-linear programming approach. Spatial Economic Analysis, 12(4), 404-428.",
   "year": "2017",
   "hazard": "Heavy flooding (Germany 2013)",
   "model": "Nonlinear programming minimising information gain between pre- and post-disaster transaction patterns (SCGE-type)",
   "scale": "National + regional (Germany)",
   "family": "Hybrid MRIA / IO with optimisation",
   "source": "Journal article",
   "link": "https://doi.org/10.1080/17421772.2017.1300680",
   "linkLabel": "Abstract"
  },
  {
   "id": "R49",
   "cite": "Otto 2017",
   "full": "Otto, C., Willner, S. N., Wenz, L., Frieler, K., & Levermann, A. (2017). Modeling loss-propagation in the global supply network: The dynamic agent-based model acclimate. Journal of Economic Dynamics and Control, 83, 232-269.",
   "year": "2017",
   "hazard": "Climate extremes (heatwaves, floods, cyclones), stylised disasters",
   "model": "Acclimate: dynamic agent-based loss-propagation model (national sectors as agents, daily prices and inventories)",
   "scale": "Global",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.jedc.2017.08.001",
   "linkLabel": "Abstract"
  },
  {
   "id": "R50",
   "cite": "Papadopoulos 2026",
   "full": "Papadopoulos, G., Ojea Ferreiro, J., & Panzica, R. (2026). Climate stress test of the global supply chain network: the case of river floods. Bank of Canada Staff Working Paper 2026-30. https://www.bankofcanada.ca/2026/09/staff-working-paper-2026-30/",
   "year": "2026",
   "hazard": "River floods",
   "model": "Data-driven agent-based network model on real firm-level customer-supplier links (FactSet) plus flood hazard maps; transmission and amplification beyond aggregated IO/CGE",
   "scale": "Global (firm level)",
   "family": "Agent-based / network models",
   "source": "Working paper",
   "link": "https://www.bankofcanada.ca/2026/09/staff-working-paper-2026-30/",
   "linkLabel": "Working paper"
  },
  {
   "id": "R51",
   "cite": "Parent 2023",
   "full": "Parent, O., vom Hofe, R., Oh, S., Ervin, P., Khalid, M. A., & Yeghiazarian, L. (2023). Estimating the socioeconomic impacts of flooding on regional economies with a computable general equilibrium model. Water Resources Research, 59(9).",
   "year": "2023",
   "hazard": "Hypothetical 100-year flood (New Hanover County, NC)",
   "model": "Static single-region CGE (rCGE)",
   "scale": "Regional (county)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1029/2022WR033474",
   "linkLabel": "Abstract"
  },
  {
   "id": "R52",
   "cite": "ReSURE2 toolkit (Tao 2025)",
   "full": "Tao, S., et al. (2025). Toolkit for coastal cities climate resilience systems for urban renewal and regreening (ReSURE2).",
   "year": "2025",
   "hazard": "Floods, heat (coastal cities)",
   "model": "Reviews methods: event/fault trees, system dynamics, ABM, MRIO, network analysis; flood footprint example",
   "scale": "City / regional",
   "family": "Project document",
   "source": "Project document",
   "link": "",
   "linkLabel": ""
  },
  {
   "id": "R53",
   "cite": "Scawthorn 2006 (HAZUS-MH)",
   "full": "Scawthorn, C., et al. (2006). HAZUS-MH flood loss estimation methodology. I: Overview and flood hazard characterization.",
   "year": "2006",
   "hazard": "Flood (riverine, coastal)",
   "model": "Direct physical damage + indirect economic loss modules",
   "scale": "National (US)",
   "family": "Depth-damage / catastrophe models",
   "source": "Methodology paper",
   "link": "https://doi.org/10.1061/(ASCE)1527-6988(2006)7:2(60)",
   "linkLabel": "Abstract"
  },
  {
   "id": "R54",
   "cite": "Schulte in den Baeumen 2015",
   "full": "Schulte in den Baeumen, H., Toebben, J., & Lenzen, M. (2015). Labour forced impacts and production losses due to the 2013 flood in Germany. Journal of Hydrology, 527, 142-150.",
   "year": "2015",
   "hazard": "River flood (Germany 2013), labour loss",
   "model": "IO-based (Steenge & Bockarjova) with supply-constraint matrix; German MRIO for regional distribution",
   "scale": "National + regional",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.jhydrol.2015.04.030",
   "linkLabel": "Abstract"
  },
  {
   "id": "R55",
   "cite": "Sieg 2019",
   "full": "Sieg, T., et al. (2019). Integrated assessment of short-term direct and indirect economic flood impacts including uncertainty quantification. PLOS ONE, 14(4), e0212932.",
   "year": "2019",
   "hazard": "River flood (Germany 2013, 8 federal states)",
   "model": "Probabilistic object-based direct damage (hazard, exposure, vulnerability uncertainty) + supply-side (Ghosh-based) IO",
   "scale": "Regional (federal states)",
   "family": "Supply-side (Ghosh) IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1371/journal.pone.0212932",
   "linkLabel": "Abstract"
  },
  {
   "id": "R56",
   "cite": "Sun 2024",
   "full": "Sun, Y., et al. (2024). Global supply chains amplify economic costs of future extreme heat risk. Nature, 627(8005), 797-804.",
   "year": "2024",
   "hazard": "Extreme heat stress",
   "model": "Disaster footprint: hybrid IO + CGE global trade module (extended ARIO), coupled with climate and epidemiological models",
   "scale": "Global",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41586-024-07147-z",
   "linkLabel": "Abstract"
  },
  {
   "id": "R57",
   "cite": "Szewczyk 2020",
   "full": "Szewczyk, W., Feyen, L., Ciscar, J.-C., Matei, N. A., Mulholland, E., & Soria, A. (2020). Economic analysis of selected climate impacts. JRC PESETA IV project, Task 14. EUR 30199 EN, Publications Office of the European Union. https://publications.jrc.ec.europa.eu/repository/handle/JRC120452",
   "year": "2020",
   "hazard": "Seven impact categories: river floods, coastal floods, agriculture, energy, droughts, windstorms, temperature mortality",
   "model": "General equilibrium model in a comparative static context; shocks enter as production capacity, labour and land changes",
   "scale": "Europe (EU regions); global spillovers in annex",
   "family": "CGE",
   "source": "Technical report",
   "link": "https://publications.jrc.ec.europa.eu/repository/handle/JRC120452",
   "linkLabel": "Report page"
  },
  {
   "id": "R58",
   "cite": "Taguchi 2022",
   "full": "Taguchi, R., Tanoue, M., Yamazaki, D., & Hirabayashi, Y. (2022). Global-scale assessment of economic losses caused by flood-related business interruption. Water, 14(6), 967.",
   "year": "2022",
   "hazard": "River floods (global, historical + RCP8.5/SSP3)",
   "model": "Global river/inundation model + business-interruption loss estimation (no trade propagation)",
   "scale": "Global (business interruption only)",
   "family": "Depth-damage / catastrophe models",
   "source": "Journal article",
   "link": "https://doi.org/10.3390/w14060967",
   "linkLabel": "Abstract"
  },
  {
   "id": "R59",
   "cite": "Tan 2019",
   "full": "Tan, L., Wu, X., Xu, Z., & Li, L. (2019). Comprehensive economic loss assessment of disaster based on CGE model and IO model: A case study on Beijing '7.21 Rainstorm'. International Journal of Disaster Risk Reduction, 39, 101246.",
   "year": "2019",
   "hazard": "Rainstorm / urban flooding (Beijing 2012)",
   "model": "Multi-sector CGE and IO model, compared",
   "scale": "City (Beijing)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.ijdrr.2019.101246",
   "linkLabel": "Abstract"
  },
  {
   "id": "R60",
   "cite": "Tanoue 2020",
   "full": "Tanoue, M., Taguchi, R., Nakata, S., Watanabe, S., Fujimori, S., & Hirabayashi, Y. (2020). Estimation of direct and indirect economic losses caused by a flood with long-lasting inundation: Application to the 2011 Thailand flood. Water Resources Research, 56(5).",
   "year": "2020",
   "hazard": "River flood, long inundation (Thailand 2011)",
   "model": "CGE (AIM/CGE) forced by a global river-inundation model; direct and indirect losses",
   "scale": "National (Thailand)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1029/2019WR026092",
   "linkLabel": "Abstract"
  },
  {
   "id": "R61",
   "cite": "Thieken 2008",
   "full": "Thieken, A. H., et al. (2008). Methods for the evaluation of direct and indirect flood losses. 4th International Symposium on Flood Defence.",
   "year": "2008",
   "hazard": "Flood (Germany 2002, 2005, 2006)",
   "model": "Empirical multi-factorial loss models from post-flood survey data; classifies direct and indirect losses by space and time",
   "scale": "Local (property level)",
   "family": "Empirical / survey loss models",
   "source": "Conference paper",
   "link": "https://gfzpublic.gfz-potsdam.de/pubman/item/item_6063_14/component/file_6064/98_Thieken.pdf",
   "linkLabel": "Full text (PDF)"
  },
  {
   "id": "R62",
   "cite": "Van Marle 2026",
   "full": "Van Marle, M., Meijer, L., Van den Brink, P., & Leentvaar, E. (2026). Klimaatdreigingen, bijbehorende cascade-effecten en gevolgen voor crisisrespons. Deltares, TNO, NIPV. https://www.deltares.nl/expertise/publicaties/klimaatdreigingen-bijbehorende-cascade-effecten-en-gevolgen-voor-crisisrespons",
   "year": "2026",
   "hazard": "Heat, drought, flood, nature fires",
   "model": "Scenario-based, qualitative cascade analysis",
   "scale": "National (Netherlands)",
   "family": "Review / qualitative",
   "source": "Report",
   "link": "https://www.deltares.nl/expertise/publicaties/klimaatdreigingen-bijbehorende-cascade-effecten-en-gevolgen-voor-crisisrespons",
   "linkLabel": "Report page"
  },
  {
   "id": "R63",
   "cite": "Verschuur 2020",
   "full": "Verschuur, J., Koks, E. E., & Hall, J. W. (2020). Port disruptions due to natural disasters: Insights into port and logistics resilience. Transportation Research Part D, 85, 102393.",
   "year": "2020",
   "hazard": "Port disruptions from cyclones and riverine flooding",
   "model": "Empirical AIS vessel-tracking analysis, fragility curves (no economic propagation model)",
   "scale": "Multi-scale empirical (US, Australia, global)",
   "family": "Port and transport network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.trd.2020.102393",
   "linkLabel": "Abstract"
  },
  {
   "id": "R64",
   "cite": "Verschuur 2022 (criticality)",
   "full": "Verschuur, J., Koks, E., & Hall, J. (2022). Ports' criticality in international trade and global supply-chains. Nature Communications, 13(1).",
   "year": "2022",
   "hazard": "None modelled (port criticality; hazard not reported)",
   "model": "OxMarTrans trade-allocation model linked to EORA MRIO",
   "scale": "Global (1,378 ports)",
   "family": "Port and transport network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41467-022-32070-0",
   "linkLabel": "Abstract"
  },
  {
   "id": "R65",
   "cite": "Verschuur 2022 (framework)",
   "full": "Verschuur, J., Pant, R., Koks, E., & Hall, J. (2022). A systemic risk framework to improve the resilience of port and supply-chain networks to natural hazards. Maritime Economics & Logistics, 24(3), 489-506.",
   "year": "2022",
   "hazard": "Natural hazards hitting ports",
   "model": "Systemic risk framework for multi-scale port networks",
   "scale": "Local, regional and global",
   "family": "Port and transport network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1057/s41278-021-00204-8",
   "linkLabel": "Abstract"
  },
  {
   "id": "R66",
   "cite": "Verschuur 2023 (multi-hazard)",
   "full": "Verschuur, J., Koks, E. E., Li, S., & Hall, J. W. (2023). Multi-hazard risk to global port infrastructure and resulting trade and logistics losses. Communications Earth & Environment, 4(1).",
   "year": "2023",
   "hazard": "Multi-hazard: cyclones, earthquakes, river/pluvial/coastal flooding, maritime extremes",
   "model": "Asset-level probabilistic risk analysis (fault trees) + port trade network",
   "scale": "Global (1,340 ports)",
   "family": "Port and transport network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s43247-022-00656-7",
   "linkLabel": "Abstract"
  },
  {
   "id": "R67",
   "cite": "Verschuur 2023 (Nat Clim)",
   "full": "Verschuur, J., Koks, E. E., & Hall, J. W. (2023). Systemic risks from climate-related disruptions at ports. Nature Climate Change, 13(8), 804-806.",
   "year": "2023",
   "hazard": "Climate-related port downtime (weather extremes, cyclones, floods)",
   "model": "Global transport-flow model (OxMarTrans) + EORA MRIO supply-chain exposure",
   "scale": "Global (1,320 ports, 207 countries)",
   "family": "Port and transport network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41558-023-01754-w",
   "linkLabel": "Abstract"
  },
  {
   "id": "R68",
   "cite": "Vismara 2026",
   "full": "Vismara, A., Fahr, S., & Senner, R. (2026). Climate input-output amplification: Assessing the impact of physical risks on global supply chains. Ecological Economics, 248, 109054.",
   "year": "2026",
   "hazard": "Climate physical risks (floods, storms, droughts, heat; RCP8.5)",
   "model": "Global IO with simultaneous supply and demand shocks and substitution (Pichler-Farmer type)",
   "scale": "Global (77 countries)",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.ecolecon.2026.109054",
   "linkLabel": "Abstract"
  },
  {
   "id": "R69",
   "cite": "Wang 2025",
   "full": "Wang, B.-W., et al. (2025). Quantifying indirect economic losses from extreme events to inform global and local adaptation strategies. Advances in Climate Change Research, 16(4), 674-687.",
   "year": "2025",
   "hazard": "Droughts, floods, storms (attribution to climate change)",
   "model": "Static global MRIO, demand-driven Leontief (comparative static); recommends CGE for prices and reallocation",
   "scale": "Global",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.accre.2025.07.001",
   "linkLabel": "Abstract"
  },
  {
   "id": "R70",
   "cite": "Willner 2018",
   "full": "Willner, S. N., Otto, C., & Levermann, A. (2018). Global economic response to river floods. Nature Climate Change, 8(7), 594-598.",
   "year": "2018",
   "hazard": "River floods (global, near-future warming)",
   "model": "Acclimate driven by global flood simulations; direct losses translated to production shocks",
   "scale": "Global",
   "family": "Agent-based / network models",
   "source": "Journal article",
   "link": "https://doi.org/10.1038/s41558-018-0173-2",
   "linkLabel": "Abstract"
  },
  {
   "id": "R71",
   "cite": "Yang 2023",
   "full": "Yang, L., Wang, M., Jiang, X., & Tatano, H. (2023). Assessing the regional economic ripple effect of flood disasters based on a spatial computable general equilibrium model considering traffic disruptions. International Journal of Disaster Risk Science, 14(3), 488-505.",
   "year": "2023",
   "hazard": "Flood + traffic network disruption (Hubei 2020)",
   "model": "Spatial CGE with marginal transport cost rate",
   "scale": "Regional (Hubei + other economic zones)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1007/s13753-023-00500-2",
   "linkLabel": "Abstract"
  },
  {
   "id": "R72",
   "cite": "Yang 2025",
   "full": "Yang, J., & Jung, K. (2025). Economic impact of flood damage based on inter-regional input-output analysis: a case of local rivers in the Nakdong River basin. Environmental Research Communications, 7(4), 041008.",
   "year": "2025",
   "hazard": "Flood (local rivers, Nakdong basin, Korea)",
   "model": "Inter-regional IO",
   "scale": "Regional (river basin)",
   "family": "Static IO / MRIO",
   "source": "Journal article",
   "link": "https://doi.org/10.1088/2515-7620/adca96",
   "linkLabel": "Abstract"
  },
  {
   "id": "R73",
   "cite": "Zeng 2019",
   "full": "Zeng, Z., Guan, D., Steenge, A., Xia, Y., & Mendoza-Tinoco, D. (2019). Flood footprint assessment: a new approach for flood-induced indirect economic impact measurement and post-flood recovery. Journal of Hydrology, 579, 124204.",
   "year": "2019",
   "hazard": "Flood (hypothetical example)",
   "model": "Flood Footprint Model: ARIO-class dynamic IO with recovery and rationing",
   "scale": "Regional economy (hypothetical example)",
   "family": "Flood footprint (hydrodynamic + IO)",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.jhydrol.2019.124204",
   "linkLabel": "Abstract"
  },
  {
   "id": "R74",
   "cite": "Zhang 2021",
   "full": "Zhang, H., Liu, C., & Wang, C. (2021). Extreme climate events and economic impacts in China: A CGE analysis with a new damage function in IAM. Technological Forecasting and Social Change, 169, 120765.",
   "year": "2021",
   "hazard": "Extreme climate events in China (RCP scenarios)",
   "model": "New IAM (EMRICES-2021): damage function rebuilt inside a 42-sector dynamic CGE",
   "scale": "National (China)",
   "family": "CGE",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.techfore.2021.120765",
   "linkLabel": "Abstract"
  },
  {
   "id": "R75",
   "cite": "Zhou 2023",
   "full": "Zhou, F., Endendijk, T., & Botzen, W. J. W. (2023). A review of the financial sector impacts of risks associated with climate change. Annual Review of Resource Economics, 15(1), 233-256.",
   "year": "2023",
   "hazard": "Climate risks (financial sector)",
   "model": "Review; notes catastrophe models where observed damage is scarce",
   "scale": "Cross-scale",
   "family": "Depth-damage / catastrophe models",
   "source": "Journal review",
   "link": "https://doi.org/10.1146/annurev-resource-101822-105702",
   "linkLabel": "Abstract"
  },
  {
   "id": "R76",
   "cite": "Zhuang 2024",
   "full": "Zhuang, L., et al. (2024). Investigating the role of refining urban flood direct loss in enhancing the accuracy of indirect economic loss assessment. International Journal of Disaster Risk Reduction, 102, 104285.",
   "year": "2024",
   "hazard": "Urban flood (Wuhan '7.6' 2016)",
   "model": "AMIL: adaptive multiregional IO with inventory and labour, with refined direct loss",
   "scale": "City (Wuhan) + ripples to province and country",
   "family": "ARIO / dynamic IO",
   "source": "Journal article",
   "link": "https://doi.org/10.1016/j.ijdrr.2024.104285",
   "linkLabel": "Abstract"
  }
 ],
 "notAdded": [
  {
   "ref": "Guan et al. 2020 (COVID-19 control measures)",
   "why": "Pandemic, not a climate hazard. Only useful as a methodological precedent (enhanced ARIO with weekly steps and input substitutability). Cite in the methods text if needed, not in the evidence map."
  },
  {
   "ref": "McCann 2011 (international business and economic geography)",
   "why": "No hazard, no loss estimate and no model: a conceptual paper on where multinationals locate. Useful only as background for why time and distance costs make supply-chain disruptions costly (just-in-time, high-value goods, global-city hubs). Cite in the introduction if needed, not in the evidence map. DOI 10.1093/jeg/lbq035."
  }
 ]
};
