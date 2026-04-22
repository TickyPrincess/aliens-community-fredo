import { CaseFile, FredoBriefing } from "@/types";

export const caseFiles: CaseFile[] = [
  {
    id: "case-roswell",
    slug: "roswell-incident-1947",
    title: "Roswell Incident",
    year: 1947,
    region: "North America",
    location: "Roswell, New Mexico, USA",
    credibility: 68,
    popularity: 97,
    status: "contested",
    overview:
      "A debris recovery event followed by rapidly changing official statements. Commonly referenced as a foundational modern UFO case.",
    tags: ["military", "declassified", "hoax disputed", "unresolved"],
    witnesses: [
      {
        id: "w1",
        name: "Jesse Marcel",
        role: "Intelligence Officer",
        reliability: 72,
        statement: "Recovered material did not match familiar weather balloon debris."
      }
    ],
    evidence: [
      {
        id: "e1",
        type: "physical",
        summary: "Debris descriptions vary by witness and publication window.",
        strength: 61,
        disputed: true
      },
      {
        id: "e2",
        type: "transcript",
        summary: "Press release reversal occurred within one news cycle.",
        strength: 74,
        disputed: false
      }
    ],
    contradictions: [
      "Initial military statement conflicts with follow-up explanation.",
      "Witness recollections became more detailed decades later."
    ],
    keyTimeline: [
      {
        id: "r1",
        date: "1947-07-08",
        title: "Recovery claim released",
        category: "document",
        summary: "Local paper cites Army Air Field recovery statement."
      },
      {
        id: "r2",
        date: "1947-07-09",
        title: "Explanation shifted to weather balloon",
        category: "document",
        summary: "Official framing changes before wider investigation concludes."
      }
    ],
    documentIds: ["doc-ros-1947-brief"],
    theories: [
      {
        id: "t1",
        name: "Misidentified military hardware",
        stance: "prosaic",
        argument: "Recovered materials linked to classified balloon surveillance programs.",
        supportingPoints: ["Historical project alignment", "Material plausibility"],
        weakPoints: ["Witness mismatch on debris behavior"]
      },
      {
        id: "t2",
        name: "Non-standard aerospace debris",
        stance: "speculative",
        argument: "Material and response pattern imply a non-routine source.",
        supportingPoints: ["Narrative reversals", "Persistent witness certainty"],
        weakPoints: ["No verifiable chain-of-custody artifacts"]
      }
    ],
    relatedCases: [
      { caseId: "case-rendlesham", reason: "Military containment narrative overlap", similarity: 62 },
      { caseId: "case-nimitz", reason: "Defense reporting pattern continuity", similarity: 49 }
    ],
    fredoSummary:
      "Roswell remains high-visibility but medium-confidence. Documentation gaps and narrative drift keep it contested rather than resolved."
  },
  {
    id: "case-rendlesham",
    slug: "rendlesham-forest-1980",
    title: "Rendlesham Forest Event",
    year: 1980,
    region: "Europe",
    location: "Suffolk, England",
    credibility: 76,
    popularity: 85,
    status: "open",
    overview:
      "USAF personnel reported unusual lights and object behavior near dual-base facilities over multiple nights.",
    tags: ["military", "radar", "contact claim", "declassified", "unresolved"],
    witnesses: [
      {
        id: "w2",
        name: "James Penniston",
        role: "Security Patrol",
        reliability: 66,
        statement: "Observed structured craft and noted surface markings."
      },
      {
        id: "w3",
        name: "Charles Halt",
        role: "Deputy Base Commander",
        reliability: 79,
        statement: "Recorded anomalous lights with directional movement."
      }
    ],
    evidence: [
      {
        id: "e3",
        type: "transcript",
        summary: "Audio recording captures real-time reactions and compass anomalies.",
        strength: 78,
        disputed: false
      },
      {
        id: "e4",
        type: "sensor",
        summary: "Radiation readings cited but methodological context debated.",
        strength: 57,
        disputed: true
      }
    ],
    contradictions: [
      "Witness timing windows are inconsistent between statements.",
      "Reported object distance varies across accounts."
    ],
    keyTimeline: [
      {
        id: "re1",
        date: "1980-12-26",
        title: "Initial patrol report",
        category: "military",
        summary: "Security unit enters forest area to investigate lights."
      },
      {
        id: "re2",
        date: "1980-12-28",
        title: "Second-night command observation",
        category: "military",
        summary: "Senior personnel document moving lights and instrument anomalies."
      }
    ],
    documentIds: ["doc-teh-1980-radar"],
    theories: [
      {
        id: "t3",
        name: "Astronomical and terrestrial misidentification",
        stance: "prosaic",
        argument: "Light sources and environmental context explain observations.",
        supportingPoints: ["Lighthouse line-of-sight", "Night patrol stress factors"],
        weakPoints: ["Does not fully explain clustered witness detail"]
      },
      {
        id: "t4",
        name: "Structured unknown craft interaction",
        stance: "mixed",
        argument: "Some testimony suggests close-range object behavior not easily reduced.",
        supportingPoints: ["Multiple personnel", "Contemporaneous audio"],
        weakPoints: ["No conclusive imaging evidence"]
      }
    ],
    relatedCases: [
      { caseId: "case-roswell", reason: "Military communication irregularities", similarity: 62 },
      { caseId: "case-nimitz", reason: "Instrument + visual combination", similarity: 69 }
    ],
    fredoSummary:
      "Rendlesham is one of the stronger military multi-witness files, but calibration and distance uncertainty prevent high-certainty conclusions."
  },
  {
    id: "case-phoenix-lights",
    slug: "phoenix-lights-1997",
    title: "Phoenix Lights",
    year: 1997,
    region: "North America",
    location: "Phoenix Metro, Arizona, USA",
    credibility: 71,
    popularity: 94,
    status: "open",
    overview:
      "Mass civilian sighting with broad geographic spread, potentially containing more than one distinct aerial event.",
    tags: ["civilian", "aerial", "unresolved"],
    witnesses: [
      {
        id: "w4",
        name: "Tim Ley",
        role: "Civilian Witness",
        reliability: 74,
        statement: "Observed large V-shaped formation passing silently overhead."
      }
    ],
    evidence: [
      {
        id: "e5",
        type: "video",
        summary: "Night recordings show stationary and descending light patterns.",
        strength: 65,
        disputed: true
      }
    ],
    contradictions: [
      "Single-event framing may conflate formation and flare-like sequences."
    ],
    keyTimeline: [
      {
        id: "p1",
        date: "1997-03-13",
        title: "Widespread reports begin",
        category: "sighting",
        summary: "Hundreds of calls across metro and surrounding areas."
      }
    ],
    documentIds: ["doc-pho-1997-news"],
    theories: [
      {
        id: "t5",
        name: "Split-event interpretation",
        stance: "mixed",
        argument: "Early structured sighting and later illumination likely separate events.",
        supportingPoints: ["Timing clusters", "Different motion signatures"],
        weakPoints: ["Some witness timelines overlap"]
      }
    ],
    relatedCases: [
      { caseId: "case-nimitz", reason: "High-volume public attention and official caution", similarity: 45 }
    ],
    fredoSummary:
      "Phoenix Lights is robust in witness volume but still ambiguous in object characterization. Best modeled as at least two event clusters."
  },
  {
    id: "case-nimitz",
    slug: "nimitz-encounter-2004",
    title: "Nimitz Carrier Group Encounter",
    year: 2004,
    region: "Pacific",
    location: "Off the coast of Southern California",
    credibility: 84,
    popularity: 92,
    status: "open",
    overview:
      "Military pilots and radar operators reported a high-maneuver object with unusual acceleration profile and no visible propulsion signature.",
    tags: ["military", "radar", "declassified", "aerial", "unresolved"],
    witnesses: [
      {
        id: "w5",
        name: "David Fravor",
        role: "Commanding Officer, Fighter Squadron",
        reliability: 86,
        statement: "Observed object moving erratically and departing rapidly."
      }
    ],
    evidence: [
      {
        id: "e6",
        type: "radar",
        summary: "Multiple radar tracks over several days with unusual altitude changes.",
        strength: 83,
        disputed: false
      },
      {
        id: "e7",
        type: "transcript",
        summary: "Pilot and controller debriefs align on key movement descriptions.",
        strength: 79,
        disputed: false
      }
    ],
    contradictions: [
      "Sensor fusion logs are partial, reducing complete trajectory reconstruction."
    ],
    keyTimeline: [
      {
        id: "n1",
        date: "2004-11-10",
        title: "Radar anomalies logged",
        category: "military",
        summary: "Carrier radar team begins recurring anomaly track notes."
      },
      {
        id: "n2",
        date: "2004-11-14",
        title: "Visual intercept",
        category: "military",
        summary: "Fighter aircraft dispatched and visual encounter recorded in debrief."
      }
    ],
    documentIds: ["doc-nim-2004-trans"],
    theories: [
      {
        id: "t6",
        name: "Advanced sensor/artifact coupling",
        stance: "prosaic",
        argument: "Complex sensor behavior and atmospheric conditions can generate misleading tracks.",
        supportingPoints: ["Known sensor edge cases"],
        weakPoints: ["Harder to reconcile with pilot visual account"]
      },
      {
        id: "t7",
        name: "Unidentified aerospace platform",
        stance: "mixed",
        argument: "Combined radar + pilot reports suggest genuine unknown object class.",
        supportingPoints: ["Multi-source consistency", "Performance profile anomalies"],
        weakPoints: ["No complete telemetry release"]
      }
    ],
    relatedCases: [
      { caseId: "case-rendlesham", reason: "Instrument + witness overlap", similarity: 69 },
      { caseId: "case-phoenix-lights", reason: "Public signal amplification dynamics", similarity: 45 }
    ],
    fredoSummary:
      "Nimitz is a high-credibility modern case because instrumentation and testimony overlap, but incomplete sensor transparency keeps final attribution open."
  },
  {
    id: "case-shag-harbour",
    slug: "shag-harbour-1967",
    title: "Shag Harbour Incident",
    year: 1967,
    region: "North America",
    location: "Nova Scotia, Canada",
    credibility: 73,
    popularity: 67,
    status: "open",
    overview:
      "Witnesses and responders reported a luminous object descending into coastal waters with no conventional wreckage recovery.",
    tags: ["civilian", "oceanic", "declassified", "unresolved"],
    witnesses: [
      {
        id: "w6",
        name: "Ron Pound",
        role: "Civilian Witness",
        reliability: 70,
        statement: "Observed glowing object skip and descend into water."
      }
    ],
    evidence: [
      {
        id: "e8",
        type: "transcript",
        summary: "Rescue dispatch logs confirm rapid emergency response.",
        strength: 71,
        disputed: false
      },
      {
        id: "e9",
        type: "photo",
        summary: "Low-quality image sequence with luminous trace.",
        strength: 49,
        disputed: true
      }
    ],
    contradictions: [
      "No recovered debris despite search operations.",
      "Object size estimates vary significantly."
    ],
    keyTimeline: [
      {
        id: "s1",
        date: "1967-10-04",
        title: "Object enters water",
        category: "sighting",
        summary: "Witness reports trigger immediate local response."
      }
    ],
    documentIds: ["doc-soc-1967-img"],
    theories: [
      {
        id: "t8",
        name: "Misidentified maritime/aircraft incident",
        stance: "prosaic",
        argument: "Night-time visibility and reporting conditions may have amplified ordinary event features.",
        supportingPoints: ["No hard physical recovery"],
        weakPoints: ["Coordinated witness directionality"]
      },
      {
        id: "t9",
        name: "Unknown trans-medium object",
        stance: "speculative",
        argument: "Descent profile and no wreckage support non-standard object behavior.",
        supportingPoints: ["Responder documentation"],
        weakPoints: ["Evidence quality limitations"]
      }
    ],
    relatedCases: [{ caseId: "case-nimitz", reason: "Anomaly behavior near military maritime zones", similarity: 58 }],
    fredoSummary:
      "Shag Harbour has a useful responder paper trail, but weak imaging and absent material evidence prevent strong attribution."
  }
];

export const fredoBriefings: FredoBriefing[] = [
  {
    id: "brief-nimitz",
    caseId: "case-nimitz",
    whatHappened:
      "Between November 10 and 14, 2004, carrier group sensors logged unusual tracks. An intercept flight then reported a close visual of a fast-moving object.",
    whyItMatters: "It combines trained witnesses with radar context, making it a strong reference case for modern UAP analysis.",
    strongestEvidence: [
      "Repeated radar anomalies across separate windows",
      "Pilot debrief consistency on object behavior",
      "Cross-reference with later public military UAP framing"
    ],
    weakestPoints: ["Partial sensor release", "No confirmed object material or persistent track handoff"],
    unresolvedQuestions: [
      "Were all radar returns from one object or a class of signatures?",
      "How much telemetry remains non-public?"
    ],
    confidence: 78
  },
  {
    id: "brief-rendlesham",
    caseId: "case-rendlesham",
    whatHappened:
      "Security teams across two nights reported lights and close-range anomalies near base territory, with audio and memo records preserved.",
    whyItMatters: "It is one of the most documented Cold War military anomaly incidents in Europe.",
    strongestEvidence: ["Multiple on-site witnesses", "Contemporaneous audio notes"],
    weakestPoints: ["Inconsistent witness time windows", "Disputed environmental explanations"],
    unresolvedQuestions: ["Single event or layered misinterpretations?", "How reliable were field instrument readings?"],
    confidence: 72
  }
];
