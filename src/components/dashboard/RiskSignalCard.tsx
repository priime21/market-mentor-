import type { RiskSignal } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn, getRiskColor } from "@/lib/utils";

export function RiskSignalCard({ signal }: { signal: RiskSignal }) {
  return (
    <Card className="border-l-2 border-l-warning">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium text-foreground">{signal.title}</h3>
        <span className={cn("shrink-0 rounded border px-1.5 py-0.5 text-[10px]", getRiskColor(signal.level))}>{signal.level}</span>
      </div>
      <p className="mt-2 text-xs text-muted">{signal.description}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {signal.assets.map((a) => (
          <span key={a} className="rounded bg-surface-elevated px-2 py-0.5 text-[10px] text-muted">{a}</span>
        ))}
      </div>
    </Card>
  );
}
