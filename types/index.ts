export type TopicTag =
  | "military"
  | "civilian"
  | "radar"
  | "contact claim"
  | "declassified"
  | "hoax disputed"
  | "unresolved"
  | "aerial"
  | "oceanic"
  | "orbital";

export type Witness = {
  id: string;
  name: string;
  role: string;
  reliability: number;
  statement: string;
};

export type EvidenceItem = {
  id: string;
  type: "radar" | "photo" | "video" | "transcript" | "physical" | "sensor";
  summary: string;
  strength: number;
  disputed: boolean;
};

export type DocumentRecord = {
  id: string;
  title: string;
  type: "declassified memo" | "field report" | "news clipping" | "transcript" | "image";
  date: string;
  source: string;
  classification: "public" | "declassified" | "restricted excerpt";
  snippet: string;
  tags: TopicTag[];
};

export type TimelineEvent = {
  id: string;
  caseId?: string;
  date: string;
  title: string;
  category: "sighting" | "military" | "document" | "community";
  summary: string;
};

export type Theory = {
  id: string;
  name: string;
  stance: "prosaic" | "mixed" | "speculative";
  argument: string;
  supportingPoints: string[];
  weakPoints: string[];
};

export type RelatedCaseLink = {
  caseId: string;
  reason: string;
  similarity: number;
};

export type FredoBriefing = {
  id: string;
  caseId: string;
  whatHappened: string;
  whyItMatters: string;
  strongestEvidence: string[];
  weakestPoints: string[];
  unresolvedQuestions: string[];
  confidence: number;
};

export type CommunityPost = {
  id: string;
  author: string;
  title: string;
  body: string;
  upvotes: number;
  comments: number;
  tags: TopicTag[];
  relatedCaseIds: string[];
  createdAt: string;
};

export type RegionCluster = {
  id: string;
  name: string;
  coordinates: [number, number];
  caseCount: number;
  dominantTags: TopicTag[];
};

export type CaseFile = {
  id: string;
  slug: string;
  title: string;
  year: number;
  region: string;
  location: string;
  credibility: number;
  popularity: number;
  status: "open" | "contested" | "closed";
  overview: string;
  tags: TopicTag[];
  witnesses: Witness[];
  evidence: EvidenceItem[];
  contradictions: string[];
  keyTimeline: TimelineEvent[];
  documentIds: string[];
  theories: Theory[];
  relatedCases: RelatedCaseLink[];
  fredoSummary: string;
};
