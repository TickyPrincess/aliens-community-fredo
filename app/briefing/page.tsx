import Link from "next/link";
import { PageTitle } from "@/components/sections/page-title";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { caseFiles, fredoBriefings } from "@/data/cases";

export default function BriefingIndexPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Briefings"
        title="AI-generated case briefings"
        description="Structured briefing view with strongest evidence, weak points, and unresolved questions."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {fredoBriefings.map((brief) => {
          const caseItem = caseFiles.find((c) => c.id === brief.caseId);
          return (
            <Card key={brief.id}>
              <CardTitle className="mb-2">{caseItem?.title ?? brief.caseId}</CardTitle>
              <CardDescription className="mb-3">{brief.whyItMatters}</CardDescription>
              <Link href={`/briefing/${brief.caseId}`} className="text-sm text-accent hover:underline">Open briefing →</Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
