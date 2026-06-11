import type { EquityWatchlistItem } from "@/types";
import { cn, formatPercent, getChangeColor, getSentimentColor, getRiskColor } from "@/lib/utils";

export function EquityWatchlistTable({ items }: { items: EquityWatchlistItem[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border bg-surface-elevated text-left text-[10px] uppercase tracking-wider text-muted">
            <th className="px-4 py-3">Ticker</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3">Day</th>
            <th className="px-4 py-3">Week</th>
            <th className="px-4 py-3">RS</th>
            <th className="px-4 py-3">Read</th>
            <th className="px-4 py-3">Risk</th>
            <th className="px-4 py-3">Thesis</th>
            <th className="px-4 py-3">Catalyst</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-border-subtle hover:bg-surface-elevated/50">
              <td className="px-4 py-3">
                <p className="font-semibold text-foreground">{item.ticker}</p>
                <p className="text-muted">{item.company}</p>
              </td>
              <td className="px-4 py-3 font-medium">${item.price?.toFixed(2) ?? "—"}</td>
              <td className={cn("px-4 py-3 font-medium", getChangeColor(item.dailyMove ?? 0))}>
                {item.dailyMove != null ? formatPercent(item.dailyMove) : "—"}
              </td>
              <td className={cn("px-4 py-3", getChangeColor(item.weeklyMove ?? 0))}>
                {item.weeklyMove != null ? formatPercent(item.weeklyMove) : "—"}
              </td>
              <td className="px-4 py-3">{item.relativeStrength?.toFixed(2) ?? "—"}</td>
              <td className="px-4 py-3">
                {item.read && (
                  <span className={cn("rounded border px-1.5 py-0.5 text-[10px]", getSentimentColor(item.read))}>{item.read}</span>
                )}
              </td>
              <td className="px-4 py-3">
                <span className={cn("rounded border px-1.5 py-0.5 text-[10px]", getRiskColor(item.riskLevel))}>{item.riskLevel}</span>
              </td>
              <td className="px-4 py-3 max-w-[200px] truncate text-muted">{item.thesisStatus ?? "Active"}</td>
              <td className="px-4 py-3 max-w-[200px] truncate">{item.latestCatalyst ?? item.catalystWatch}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
