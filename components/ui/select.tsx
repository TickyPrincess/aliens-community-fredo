import { cn } from "@/lib/utils";

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn("h-10 rounded-md border border-border bg-mutedPanel px-3 text-sm text-text focus:outline-none focus:ring-1 focus:ring-accent", className)}
      {...props}
    >
      {children}
    </select>
  );
}
