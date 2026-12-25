export function Row({
  label,
  value,
  tone = "text-muted",
}: {
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className="my-1 flex justify-between gap-3 rounded-[9px] border border-border bg-background px-3.5 py-2.5 text-base">
      <span className="text-foreground">{label}</span>
      <span className={tone}>{value}</span>
    </div>
  );
}
