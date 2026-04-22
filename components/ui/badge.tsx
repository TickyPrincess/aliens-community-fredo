import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-border bg-mutedPanel px-2.5 py-1 text-xs capitalize text-subtext", className)}>
      {children}
    </span>
  );
}
