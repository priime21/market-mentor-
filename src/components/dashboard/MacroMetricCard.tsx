import type { MacroMetric } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn, getRiskColor } from "@/lib/utils";

export function MacroMetricCard({ metric }: { metric: MacroMetric }) {
  const trendColor = metric.trend === "Rising" ? "text-positive" : metric.trend === "Falling" ? "text-negative" : "text-neutral";
  return (
    <Card>
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-foreground">{metric.name}</p>
        <span className={cn("rounded border px-1.5 py-0.5 text-[10px]", getRiskColor(metric.riskLevel))}>{metric.riskLevel}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-xl font-semibold text-foreground">{metric.latest}</span>
        <span className="text-xs text-muted">prev {metric.previous}</span>
        <span className={cn("text-xs font-medium", trendColor)}>{metric.trend}</span>
      </div>
      <p className="mt-2 text-xs text-muted line-clamp-2">{metric.interpretation}</p>
      <div className="mt-3 grid gap-1 text-[10px] text-muted">
        <div>Consensus: {metric.consensus}</div>
        <div>Next: {metric.nextRelease}</div>
      </div>
    </Card>
  );
}
