import { Card } from "@/components/ui/card";

export function StatGrid({ items }: { items: Array<{ label: string; value: string; note: string }> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="space-y-2 p-4">
          <p className="text-xs uppercase tracking-widest text-subtext">{item.label}</p>
          <p className="text-2xl font-semibold text-text">{item.value}</p>
          <p className="text-sm text-subtext">{item.note}</p>
        </Card>
      ))}
    </div>
  );
}
