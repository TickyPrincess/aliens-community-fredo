import { caseFiles } from "@/data/cases";

type MockQuery = {
  query: string;
  summary: string;
  relatedCaseIds: string[];
  documentIds: string[];
  theoryClusters: string[];
  confidenceNote: string;
};

export const mockQueries: MockQuery[] = [
  {
    query: "most credible UFO cases from the 20th century",
    summary:
      "Within this archive, Rendlesham and Shag Harbour rank higher for contemporaneous records. Roswell remains culturally central but structurally contested.",
    relatedCaseIds: ["case-rendlesham", "case-shag-harbour", "case-roswell"],
    documentIds: ["doc-teh-1980-radar", "doc-soc-1967-img", "doc-ros-1947-brief"],
    theoryClusters: ["Military reporting integrity", "Witness timeline drift", "Signal vs story amplification"],
    confidenceNote: "Medium confidence. Archive quality varies by decade and source chain."
  },
  {
    query: "military incidents involving radar anomalies",
    summary:
      "Nimitz and Rendlesham are primary radar-linked military files. Nimitz has stronger sensor context; Rendlesham has richer narrative but more timing contradictions.",
    relatedCaseIds: ["case-nimitz", "case-rendlesham"],
    documentIds: ["doc-nim-2004-trans", "doc-teh-1980-radar"],
    theoryClusters: ["Sensor reliability under stress", "Correlated witness and instrument tracks"],
    confidenceNote: "Moderate-to-high confidence on pattern existence; low confidence on final object attribution."
  },
  {
    query: "cases similar to Roswell",
    summary:
      "Roswell shares strong pattern overlap with cases showing early official narrative shifts, sparse physical chain-of-custody, and high public myth pressure.",
    relatedCaseIds: ["case-rendlesham", "case-phoenix-lights"],
    documentIds: ["doc-ros-1947-brief", "doc-pho-1997-news"],
    theoryClusters: ["Narrative reversal", "Information vacuum effects"],
    confidenceNote: "Medium confidence. Similarity is structural, not evidentiary equivalence."
  },
  {
    query: "timeline of major UAP reports",
    summary:
      "Archive peaks cluster around 1947, 1967, 1980, 1997, and 2004 with new attention waves in 2017 onward due to official document releases.",
    relatedCaseIds: ["case-roswell", "case-shag-harbour", "case-rendlesham", "case-phoenix-lights", "case-nimitz"],
    documentIds: ["doc-ros-1947-brief", "doc-soc-1967-img", "doc-teh-1980-radar", "doc-pho-1997-news", "doc-nim-2004-trans"],
    theoryClusters: ["Decade-based reporting cycles", "Policy/media attention spikes"],
    confidenceNote: "High confidence on chronology, lower confidence on cross-era comparability."
  }
];

export const fallbackResponse = (query: string) => {
  const lower = query.toLowerCase();
  const found = mockQueries.find((q) => lower.includes(q.query.split(" ")[0]) || q.query.includes(lower));

  if (found) return found;

  const topCases = [...caseFiles].sort((a, b) => b.credibility - a.credibility).slice(0, 3);
  return {
    query,
    summary:
      "Fredo could not find an exact query template, so this is a broad scan across high-signal cases and nearby archive references.",
    relatedCaseIds: topCases.map((c) => c.id),
    documentIds: ["doc-nim-2004-trans", "doc-teh-1980-radar"],
    theoryClusters: ["Cross-case signal clustering", "Conflicting witness narratives", "Evidence confidence weighting"],
    confidenceNote: "Low-to-medium confidence. Refine by year, region, or evidence type for better precision."
  };
};
