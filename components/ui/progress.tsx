export function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-mutedPanel">
      <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.max(4, value)}%` }} />
    </div>
  );
}
