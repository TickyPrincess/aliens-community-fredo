"use client";

import { useMemo, useState } from "react";
import { caseFiles } from "@/data/cases";
import { PageTitle } from "@/components/sections/page-title";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CaseCard } from "@/components/sections/case-card";
import { Card, CardDescription } from "@/components/ui/card";

const allTags = ["all", "military", "civilian", "radar", "contact claim", "declassified", "hoax disputed", "unresolved"] as const;

export default function CasesPage() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<(typeof allTags)[number]>("all");
  const [sortBy, setSortBy] = useState("year-desc");

  const filtered = useMemo(() => {
    const base = caseFiles.filter((c) => {
      const matchesSearch = [c.title, c.region, c.location, c.overview].join(" ").toLowerCase().includes(q.toLowerCase());
      const matchesTag = tag === "all" ? true : c.tags.includes(tag);
      return matchesSearch && matchesTag;
    });

    return base.sort((a, b) => {
      switch (sortBy) {
        case "year-asc":
          return a.year - b.year;
        case "credibility":
          return b.credibility - a.credibility;
        case "popularity":
          return b.popularity - a.popularity;
        default:
          return b.year - a.year;
      }
    });
  }, [q, tag, sortBy]);

  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Case database"
        title="Incident directory"
        description="Search and filter anomaly records by tag, chronology, and signal confidence."
      />

      <Card className="grid gap-3 md:grid-cols-3">
        <Input placeholder="Search by title, location, region..." value={q} onChange={(e) => setQ(e.target.value)} />
        <Select value={tag} onChange={(e) => setTag(e.target.value as (typeof allTags)[number])}>
          {allTags.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </Select>
        <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="year-desc">Newest year</option>
          <option value="year-asc">Oldest year</option>
          <option value="credibility">Highest credibility</option>
          <option value="popularity">Most discussed</option>
        </Select>
      </Card>

      {filtered.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <Card>
          <CardDescription>No cases match current filters. Try resetting the tag or broadening your search.</CardDescription>
        </Card>
      )}
    </div>
  );
}
