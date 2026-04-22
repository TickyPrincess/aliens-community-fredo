import Link from "next/link";
import { PageTitle } from "@/components/sections/page-title";
import { Card } from "@/components/ui/card";
import { timelineEvents } from "@/data/timeline";

export default function TimelinePage() {
  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Timeline"
        title="Major anomaly milestones"
        description="Cross-case chronology of sightings, military events, and archive releases."
      />

      <div className="space-y-3">
        {timelineEvents
          .slice()
          .sort((a, b) => +new Date(a.date) - +new Date(b.date))
          .map((event) => (
            <Card key={event.id} className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <p className="text-xs uppercase tracking-widest text-subtext">{event.date}</p>
                <p className="text-lg font-medium">{event.title}</p>
                <p className="text-sm text-subtext">{event.summary}</p>
              </div>
              {event.caseId ? (
                <Link href={`/cases/${event.caseId}`} className="text-sm text-accent hover:underline">
                  Open case →
                </Link>
              ) : (
                <span className="text-xs text-subtext">Archive-only milestone</span>
              )}
            </Card>
          ))}
      </div>
    </div>
  );
}
