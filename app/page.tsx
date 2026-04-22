import Link from "next/link";
import { caseFiles } from "@/data/cases";
import { documents } from "@/data/documents";
import { communityPosts } from "@/data/community";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { CaseCard } from "@/components/sections/case-card";

export default function LandingPage() {
  const featured = caseFiles.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-border bg-panel p-6 md:p-10">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-subtext">Research the unexplained</p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">Aliens Community is a research layer for anomaly intelligence.</h1>
        <p className="mt-5 max-w-2xl text-subtext">
          Navigate sightings, declassified records, timelines, and unresolved patterns. Fredo helps you scan cases, connect incidents, and produce briefings with explicit uncertainty.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/explore"><Button>Enter platform</Button></Link>
          <Link href="/fredo"><Button variant="outline">Try Fredo</Button></Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold">Featured case files</h2>
          <Link href="/cases" className="text-sm text-accent hover:underline">View all cases</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardTitle className="mb-2">Archive</CardTitle>
          <CardDescription>Mock declassified memos, field reports, transcripts, and image records.</CardDescription>
          <p className="mt-4 text-2xl font-semibold">{documents.length} Records</p>
          <Link href="/archive" className="mt-3 inline-block text-sm text-accent hover:underline">Open archive →</Link>
        </Card>
        <Card>
          <CardTitle className="mb-2">Timeline</CardTitle>
          <CardDescription>Decade-spanning events clustered by military, sighting, and document milestones.</CardDescription>
          <p className="mt-4 text-2xl font-semibold">1947 → 2026</p>
          <Link href="/timeline" className="mt-3 inline-block text-sm text-accent hover:underline">Scan timeline →</Link>
        </Card>
        <Card>
          <CardTitle className="mb-2">Community</CardTitle>
          <CardDescription>Research threads, unresolved theories, and active case discussions.</CardDescription>
          <p className="mt-4 text-2xl font-semibold">{communityPosts.length}+ Trending threads</p>
          <Link href="/community" className="mt-3 inline-block text-sm text-accent hover:underline">Join discussions →</Link>
        </Card>
      </section>
    </div>
  );
}
