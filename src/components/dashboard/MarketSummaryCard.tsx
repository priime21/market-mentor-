import { Card } from "../layout/DashboardLayout";
import { cn, formatPercent, getChangeColor } from "@/lib/utils";
import type { TapeBias, CryptoTape, PriceQuote } from "@/types";

export function MarketSummaryCard({
  equityTape,
  cryptoTape,
  quotes,
}: {
  equityTape: TapeBias;
  cryptoTape: CryptoTape;
  quotes: PriceQuote[];
}) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-muted">Equity Tape</span>
          <p className="text-sm font-medium text-foreground">{equityTape}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-widest text-muted">Crypto Tape</span>
          <p className="text-sm font-medium text-foreground">{cryptoTape}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {quotes.map((q) => (
          <div key={q.symbol} className="rounded-lg border border-border-subtle bg-surface-elevated p-3">
            <p className="text-[10px] uppercase tracking-wider text-muted">{q.symbol}</p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {q.symbol.includes("Y") || q.symbol === "VIX" ? q.price.toFixed(2) : q.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              {q.symbol.includes("Y") && q.symbol !== "VIX" ? "%" : ""}
            </p>
            <p className={cn("text-xs font-medium", getChangeColor(q.changePercent))}>
              {formatPercent(q.changePercent)}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
