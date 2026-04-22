import { PageTitle } from "@/components/sections/page-title";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { regionClusters } from "@/data/community";
import { Badge } from "@/components/ui/badge";

export default function MapPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Region clusters"
        title="Mock incident density map"
        description="Demo map cards showing where anomaly reports cluster most often."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {regionClusters.map((cluster) => (
          <Card key={cluster.id}>
            <CardTitle className="mb-1">{cluster.name}</CardTitle>
            <CardDescription>
              Coordinates: {cluster.coordinates[0]}, {cluster.coordinates[1]}
            </CardDescription>
            <p className="mt-3 text-sm text-subtext">Case count: {cluster.caseCount}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {cluster.dominantTags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
