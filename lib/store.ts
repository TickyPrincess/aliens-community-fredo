import { caseFiles, fredoBriefings } from "@/data/cases";
import { communityPosts, regionClusters } from "@/data/community";
import { documents } from "@/data/documents";
import { timelineEvents } from "@/data/timeline";

export { caseFiles, fredoBriefings, communityPosts, regionClusters, documents, timelineEvents };

export const findCaseById = (id: string) => caseFiles.find((c) => c.id === id);
export const findBriefingByCaseId = (caseId: string) => fredoBriefings.find((b) => b.caseId === caseId);
