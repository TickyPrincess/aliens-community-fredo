import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { documents } from "@/data/documents";
import { findCaseById } from "@/lib/store";
import { scoreToLabel } from "@/lib/utils";

export default async function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = findCaseById(id);
  if (!item) notFound();

  const relatedDocs = documents.filter((d) => item.documentIds.includes(d.id));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">{item.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
        <h1 className="text-3xl font-semibold">{item.title}</h1>
        <p className="text-subtext">{item.location} · {item.year}</p>
        <p className="max-w-3xl text-subtext">{item.overview}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardTitle className="mb-3">Fredo summary</CardTitle>
          <CardDescription className="text-base text-text">{item.fredoSummary}</CardDescription>
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs text-subtext">
              <span>Credibility</span><span>{scoreToLabel(item.credibility)} · {item.credibility}</span>
            </div>
            <Progress value={item.credibility} />
          </div>
        </Card>
        <Card>
          <CardTitle className="mb-3">Key witnesses</CardTitle>
          <div className="space-y-3">
            {item.witnesses.map((w) => (
              <div key={w.id} className="rounded-md border border-border p-3">
                <p className="font-medium">{w.name}</p>
                <p className="text-xs text-subtext">{w.role} · reliability {w.reliability}</p>
                <p className="mt-1 text-sm text-subtext">“{w.statement}”</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle className="mb-3">Timeline</CardTitle>
          <div className="space-y-3">
            {item.keyTimeline.map((e) => (
              <div key={e.id} className="rounded-md border border-border bg-mutedPanel p-3">
                <p className="text-xs text-subtext">{e.date}</p>
                <p className="font-medium">{e.title}</p>
                <p className="text-sm text-subtext">{e.summary}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-3">Contradictions & weak points</CardTitle>
          <ul className="list-disc space-y-2 pl-5 text-sm text-subtext">
            {item.contradictions.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Card>
      </div>

      <Card>
        <CardTitle className="mb-3">Related documents</CardTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {relatedDocs.map((doc) => (
            <div key={doc.id} className="rounded-md border border-border p-3">
              <p className="font-medium">{doc.title}</p>
              <p className="text-xs text-subtext">{doc.type} · {doc.classification}</p>
              <p className="mt-1 text-sm text-subtext">{doc.snippet}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href={`/briefing/${item.id}`} className="text-sm text-accent hover:underline">Open full AI briefing →</Link>
        <Link href="/cases" className="text-sm text-subtext hover:text-text">Back to directory</Link>
      </div>
    </div>
  );
}
