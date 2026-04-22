import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { findBriefingByCaseId, findCaseById } from "@/lib/store";

export default async function BriefingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const briefing = findBriefingByCaseId(id);
  const caseItem = findCaseById(id);
  if (!briefing || !caseItem) notFound();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-subtext">Fredo case briefing</p>
        <h1 className="mt-2 text-3xl font-semibold">{caseItem.title}</h1>
        <p className="mt-2 text-subtext">Confidence score: {briefing.confidence}/100</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle className="mb-2">What happened</CardTitle>
          <CardDescription>{briefing.whatHappened}</CardDescription>
        </Card>
        <Card>
          <CardTitle className="mb-2">Why it matters</CardTitle>
          <CardDescription>{briefing.whyItMatters}</CardDescription>
        </Card>
        <Card>
          <CardTitle className="mb-2">Strongest evidence</CardTitle>
          <ul className="list-disc pl-5 text-sm text-subtext space-y-2">
            {briefing.strongestEvidence.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Card>
        <Card>
          <CardTitle className="mb-2">Weakest points</CardTitle>
          <ul className="list-disc pl-5 text-sm text-subtext space-y-2">
            {briefing.weakestPoints.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Card>
      </div>

      <Card>
        <CardTitle className="mb-2">Unresolved questions</CardTitle>
        <ul className="list-disc pl-5 text-sm text-subtext space-y-2">
          {briefing.unresolvedQuestions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </Card>

      <Card>
        <CardTitle className="mb-2">Related cases</CardTitle>
        <div className="flex flex-wrap gap-4">
          {caseItem.relatedCases.map((r) => (
            <Link key={r.caseId} href={`/cases/${r.caseId}`} className="text-sm text-accent hover:underline">
              {r.caseId} · similarity {r.similarity}
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
