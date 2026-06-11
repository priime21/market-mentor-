import type { Alert } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn, formatTimestamp, getRiskColor } from "@/lib/utils";

export function AlertCard({ alert }: { alert: Alert }) {
  return (
    <Card className={cn(!alert.isActive && "opacity-60")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-muted">{alert.type}</span>
          <h3 className="text-sm font-medium text-foreground">{alert.condition}</h3>
        </div>
        <span className={cn("rounded border px-1.5 py-0.5 text-[10px]", getRiskColor(alert.riskLevel))}>{alert.riskLevel}</span>
      </div>
      <p className="mt-2 text-xs text-foreground">{alert.explanation}</p>
      <p className="mt-1 text-xs text-muted"><span className="text-warning">Why it matters:</span> {alert.whyItMatters}</p>
      <div className="mt-3 grid gap-1 text-[10px] text-muted">
        <div>Triggered: {formatTimestamp(alert.triggeredAt)}</div>
        <div>Second-order: {alert.secondOrderEffects}</div>
        {alert.relatedThesis && <div>Thesis: {alert.relatedThesis}</div>}
      </div>
    </Card>
  );
}
