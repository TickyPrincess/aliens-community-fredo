import Link from "next/link";
import { PageTitle } from "@/components/sections/page-title";
import { StatGrid } from "@/components/sections/stat-grid";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { caseFiles } from "@/data/cases";
import { documents } from "@/data/documents";
import { timelineEvents } from "@/data/timeline";
import { communityPosts } from "@/data/community";

export default function ExplorePage() {
  const unresolved = caseFiles.filter((c) => c.tags.includes("unresolved")).length;

  return (
    <div className="space-y-8">
      <PageTitle
        eyebrow="Dashboard"
        title="Research console"
        description="A front door into anomalies, records, and briefing workflows."
      />

      <StatGrid
        items={[
          { label: "Case files", value: String(caseFiles.length), note: "Indexed across decades" },
          { label: "Archive docs", value: String(documents.length), note: "Declassified + public records" },
          { label: "Timeline events", value: String(timelineEvents.length), note: "Cross-era milestones" },
          { label: "Unresolved", value: String(unresolved), note: "Open classification" }
        ]}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Fredo search", "Run natural language case scans", "/fredo"],
          ["Cases directory", "Filter by tags, region, and credibility", "/cases"],
          ["Archive", "Browse source documents and transcripts", "/archive"],
          ["Community", "Track discussion and theory clusters", "/community"]
        ].map(([title, desc, href]) => (
          <Card key={title} className="hover:border-accent/60">
            <CardTitle className="mb-2 text-base">{title}</CardTitle>
            <CardDescription>{desc}</CardDescription>
            <Link href={href} className="mt-4 inline-block text-sm text-accent hover:underline">
              Open →
            </Link>
          </Card>
        ))}
      </div>

      <Card>
        <CardTitle className="mb-2">Active thread snapshot</CardTitle>
        <CardDescription>{communityPosts[0].title}</CardDescription>
        <p className="mt-4 text-sm text-subtext">{communityPosts[0].body}</p>
      </Card>
    </div>
  );
}
