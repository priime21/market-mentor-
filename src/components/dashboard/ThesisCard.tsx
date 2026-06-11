import type { Thesis } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn, getRiskColor } from "@/lib/utils";

const statusColors: Record<string, string> = {
  Active: "text-positive",
  Strengthening: "text-positive",
  Weakening: "text-warning",
  Invalidated: "text-negative",
  "Under Review": "text-neutral",
};

export function ThesisCard({ thesis }: { thesis: Thesis }) {
  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-muted">{thesis.assetType}</span>
          <h3 className="text-lg font-semibold text-foreground">{thesis.asset}</h3>
        </div>
        <span className={cn("text-sm font-medium", statusColors[thesis.status])}>{thesis.status}</span>
      </div>
      <p className="mt-3 text-sm text-foreground">{thesis.coreThesis}</p>
      <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
        <div><span className="text-muted">Driver:</span> {thesis.driver}</div>
        <div><span className="text-muted">Timeframe:</span> {thesis.expectedTimeframe}</div>
        <div className="sm:col-span-2"><span className="text-muted">Market pricing in:</span> {thesis.marketPricingIn}</div>
        <div><span className="text-muted">Narrative:</span> {thesis.narrative}</div>
        <div><span className="text-muted">Catalysts:</span> {thesis.majorCatalysts.join(", ")}</div>
        <div className="sm:col-span-2"><span className="text-muted">Key risks:</span> {thesis.keyRisks.join("; ")}</div>
        <div className="sm:col-span-2"><span className="text-muted">Invalidating:</span> {thesis.invalidatingConditions.join("; ")}</div>
      </div>
    </Card>
  );
}
