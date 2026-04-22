"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageTitle } from "@/components/sections/page-title";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { caseFiles } from "@/data/cases";
import { documents } from "@/data/documents";
import { fallbackResponse, mockQueries } from "@/data/fredo";

const suggestions = [
  "most credible UFO cases from the 20th century",
  "military incidents involving radar anomalies",
  "cases similar to Roswell",
  "timeline of major UAP reports",
  "patterns in recurring sightings"
];

export default function FredoPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof fallbackResponse> | null>(null);

  const runQuery = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1100));
    const known = mockQueries.find((item) => item.query.toLowerCase() === q.toLowerCase());
    setResult(known ?? fallbackResponse(q));
    setLoading(false);
  };

  const relatedCases = useMemo(
    () => caseFiles.filter((c) => result?.relatedCaseIds.includes(c.id)),
    [result]
  );
  const refs = useMemo(() => documents.filter((d) => result?.documentIds.includes(d.id)), [result]);

  return (
    <div className="space-y-8">
      <PageTitle
        eyebrow="Fredo agent"
        title="Anomaly research assistant"
        description="Search cases, surface related incidents, and generate uncertainty-aware briefings."
      />

      <Card className="space-y-4">
        <CardTitle className="text-base">Query Fredo</CardTitle>
        <div className="flex flex-col gap-3 md:flex-row">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ask about sightings, timelines, or incident patterns..." />
          <Button onClick={() => runQuery(query)}>Run search</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuery(item);
                void runQuery(item);
              }}
              className="rounded-md border border-border bg-mutedPanel px-3 py-1 text-xs text-subtext hover:text-text"
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <Card className="space-y-3">
          <Badge>Fredo processing</Badge>
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <p className="text-xs text-subtext">Scanning case vectors, timelines, and archive references…</p>
        </Card>
      ) : null}

      {!loading && result ? (
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2 space-y-4">
            <Badge>Fredo summary</Badge>
            <CardDescription className="text-base text-text">{result.summary}</CardDescription>
            <div>
              <h3 className="mb-2 text-sm font-semibold">Theory clusters</h3>
              <div className="flex flex-wrap gap-2">
                {result.theoryClusters.map((cluster) => (
                  <Badge key={cluster}>{cluster}</Badge>
                ))}
              </div>
            </div>
            <div className="rounded-md border border-warning/30 bg-warning/10 p-3 text-sm text-warning">
              Confidence note: {result.confidenceNote}
            </div>
          </Card>

          <Card className="space-y-3">
            <CardTitle className="text-base">Related cases</CardTitle>
            {relatedCases.length ? (
              relatedCases.map((c) => (
                <Link key={c.id} href={`/cases/${c.id}`} className="block rounded-md border border-border p-3 hover:border-accent/60">
                  <p className="font-medium">{c.title}</p>
                  <p className="text-xs text-subtext">{c.year} · {c.region}</p>
                </Link>
              ))
            ) : (
              <p className="text-sm text-subtext">No direct links found for this query.</p>
            )}
          </Card>

          <Card className="lg:col-span-3">
            <CardTitle className="mb-3 text-base">Document references</CardTitle>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {refs.map((doc) => (
                <div key={doc.id} className="rounded-lg border border-border bg-mutedPanel p-3">
                  <p className="text-sm font-medium">{doc.title}</p>
                  <p className="mt-1 text-xs text-subtext">{doc.type} · {doc.date}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : null}

      {!loading && !result ? (
        <Card>
          <CardDescription>
            Start with a suggested query or enter your own. Fredo returns a structured mock briefing with related cases and references.
          </CardDescription>
        </Card>
      ) : null}
    </div>
  );
}
