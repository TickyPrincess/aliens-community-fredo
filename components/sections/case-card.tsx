import Link from "next/link";
import { CaseFile } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { scoreToLabel } from "@/lib/utils";

export function CaseCard({ item }: { item: CaseFile }) {
  return (
    <Card className="group transition hover:-translate-y-0.5 hover:border-accent/60">
      <div className="mb-3 flex items-center justify-between text-xs text-subtext">
        <span>{item.year}</span>
        <span>{item.region}</span>
      </div>
      <CardTitle className="mb-2 text-base group-hover:text-accent">{item.title}</CardTitle>
      <CardDescription className="mb-4 line-clamp-2">{item.overview}</CardDescription>
      <div className="mb-4 grid gap-2">
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-subtext">
            <span>Credibility</span>
            <span>{scoreToLabel(item.credibility)} · {item.credibility}</span>
          </div>
          <Progress value={item.credibility} />
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {item.tags.slice(0, 3).map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <Link href={`/cases/${item.id}`} className="text-sm text-accent hover:underline">
        Open case file →
      </Link>
    </Card>
  );
}
