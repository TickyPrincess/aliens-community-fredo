import { DocumentRecord } from "@/types";

export const documents: DocumentRecord[] = [
  {
    id: "doc-ros-1947-brief",
    title: "Field Communication: Debris Recovery Near Roswell",
    type: "field report",
    date: "1947-07-09",
    source: "Regional Army Air Field Log",
    classification: "restricted excerpt",
    snippet: "Initial debris description inconsistent across two dispatches issued within 11 hours.",
    tags: ["military", "declassified", "unresolved"]
  },
  {
    id: "doc-teh-1980-radar",
    title: "Night Radar Trace Summary - Rendlesham Sector",
    type: "declassified memo",
    date: "1981-02-16",
    source: "MoD Archive Release 2001",
    classification: "declassified",
    snippet: "Multiple low-altitude returns were logged, then lost without transponder correlation.",
    tags: ["military", "radar", "declassified"]
  },
  {
    id: "doc-nim-2004-trans",
    title: "Pilot Debrief Transcript: Tic Tac Encounter",
    type: "transcript",
    date: "2004-11-18",
    source: "Carrier Group Witness Channel",
    classification: "public",
    snippet: "Object descended rapidly, no visible exhaust, no identifiable control surfaces.",
    tags: ["military", "radar", "aerial"]
  },
  {
    id: "doc-pho-1997-news",
    title: "Phoenix Lights Regional Coverage Digest",
    type: "news clipping",
    date: "1997-03-15",
    source: "Arizona Press Archive",
    classification: "public",
    snippet: "Civilian calls outnumbered official statements by 60:1 in first 24 hours.",
    tags: ["civilian", "unresolved", "aerial"]
  },
  {
    id: "doc-soc-1967-img",
    title: "Photogrammetry Review: Shag Harbour Image Series",
    type: "image",
    date: "1968-01-03",
    source: "Maritime Photo Unit",
    classification: "declassified",
    snippet: "Frames show luminous pattern but exposure and distance prevent shape confidence.",
    tags: ["oceanic", "declassified", "unresolved"]
  }
];
