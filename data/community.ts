import { CommunityPost, RegionCluster } from "@/types";

export const communityPosts: CommunityPost[] = [
  {
    id: "post-1",
    author: "Mira_K",
    title: "Recurring radar dropout pattern in coastal military cases",
    body: "Comparing 1967, 2004, and 2015 logs, I keep seeing short radar dropout windows right before visual reacquisition.",
    upvotes: 412,
    comments: 63,
    tags: ["radar", "military", "unresolved"],
    relatedCaseIds: ["case-nimitz", "case-shag-harbour"],
    createdAt: "2026-03-02"
  },
  {
    id: "post-2",
    author: "ArchiveNomad",
    title: "Rendlesham witness timeline mismatch",
    body: "Two witness statements place the second-night event 40 minutes apart. Might be memory drift or logging error.",
    upvotes: 288,
    comments: 41,
    tags: ["military", "declassified", "hoax disputed"],
    relatedCaseIds: ["case-rendlesham"],
    createdAt: "2026-02-14"
  },
  {
    id: "post-3",
    author: "SableOrbit",
    title: "Could Phoenix Lights split into two separate events?",
    body: "Trajectory reports suggest one structured formation plus a later illumination event. We should separate narratives.",
    upvotes: 509,
    comments: 124,
    tags: ["civilian", "unresolved", "aerial"],
    relatedCaseIds: ["case-phoenix-lights"],
    createdAt: "2026-04-01"
  }
];

export const regionClusters: RegionCluster[] = [
  {
    id: "cluster-sw-us",
    name: "Southwest US Corridor",
    coordinates: [33.4, -112.1],
    caseCount: 34,
    dominantTags: ["civilian", "aerial", "unresolved"]
  },
  {
    id: "cluster-north-atlantic",
    name: "North Atlantic Military Belt",
    coordinates: [36.9, -70.2],
    caseCount: 19,
    dominantTags: ["military", "radar", "declassified"]
  },
  {
    id: "cluster-uk-forest",
    name: "East England Forest Zone",
    coordinates: [52.1, 1.5],
    caseCount: 11,
    dominantTags: ["military", "contact claim", "hoax disputed"]
  }
];
