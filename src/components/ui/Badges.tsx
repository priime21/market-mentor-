export function NarrativeStrengthBadge({ strength }: { strength: number }) {
  const color = strength >= 70 ? "text-positive" : strength >= 40 ? "text-warning" : "text-neutral";
  return (
    <span className={`text-xs font-medium ${color}`}>{strength}/100</span>
  );
}

export function SignalNoiseBadge({ quality }: { quality: string }) {
  const colors: Record<string, string> = {
    High: "bg-positive/20 text-positive border-positive/30",
    Medium: "bg-warning/20 text-warning border-warning/30",
    Low: "bg-neutral/20 text-neutral border-neutral/30",
  };
  return (
    <span className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${colors[quality] ?? colors.Low}`}>
      {quality}
    </span>
  );
}
