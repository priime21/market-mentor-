import type { AIStock } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { NarrativeStrengthBadge, SignalNoiseBadge } from "../ui/Badges";
import { cn, formatPercent, getChangeColor, getRiskColor } from "@/lib/utils";

export function AIStockCard({ stock }: { stock: AIStock }) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-lg font-semibold text-foreground">{stock.ticker}</p>
          <p className="text-xs text-muted">{stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">${stock.price.toFixed(2)}</p>
          <p className={cn("text-xs font-medium", getChangeColor(stock.dailyMove))}>{formatPercent(stock.dailyMove)}</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div><span className="text-muted">RS vs NDX:</span> <span className="text-foreground">{stock.relativeStrengthVsNasdaq.toFixed(2)}x</span></div>
        <div><span className="text-muted">Theme:</span> <span className="text-foreground">{stock.theme}</span></div>
        <div className="col-span-2"><span className="text-muted">Catalyst:</span> <span className="text-foreground">{stock.catalyst}</span></div>
        <div className="flex items-center gap-1"><span className="text-muted">Narrative:</span> <NarrativeStrengthBadge strength={stock.narrativeStrength} /></div>
        <div className="flex items-center gap-1"><span className="text-muted">Signal:</span> <SignalNoiseBadge quality={stock.signalVsNoise} /></div>
        <div><span className="text-muted">Risk:</span> <span className={cn("rounded border px-1.5 py-0.5 text-[10px]", getRiskColor(stock.riskLevel))}>{stock.riskLevel}</span></div>
        <div><span className="text-muted">Next:</span> <span className="text-foreground">{stock.upcomingCatalyst}</span></div>
      </div>
    </Card>
  );
}
