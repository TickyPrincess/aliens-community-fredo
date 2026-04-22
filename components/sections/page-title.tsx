import { Badge } from "@/components/ui/badge";

export function PageTitle({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return (
    <div className="space-y-3">
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h1 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{title}</h1>
      <p className="max-w-3xl text-sm text-subtext md:text-base">{description}</p>
    </div>
  );
}
