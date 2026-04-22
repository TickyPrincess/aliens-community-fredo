import { PageTitle } from "@/components/sections/page-title";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { documents } from "@/data/documents";

export default function ArchivePage() {
  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Document archive"
        title="Declassified and public records"
        description="Simulated dossier cards with source metadata and classification markers."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {documents.map((doc) => (
          <Card key={doc.id} className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <Badge>{doc.classification}</Badge>
              <span className="text-xs text-subtext">{doc.date}</span>
            </div>
            <CardTitle className="text-base">{doc.title}</CardTitle>
            <CardDescription>{doc.snippet}</CardDescription>
            <div className="space-y-1 text-xs text-subtext">
              <p>Type: {doc.type}</p>
              <p>Source: {doc.source}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {doc.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
