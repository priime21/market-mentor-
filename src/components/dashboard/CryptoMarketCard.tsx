import type { CryptoDashboardData } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { formatPrice, formatPercent, cn, getChangeColor } from "@/lib/utils";

export function CryptoMarketCard({ data }: { data: CryptoDashboardData }) {
  const metrics = [
    { label: "Total Market Cap", value: formatPrice(data.totalMarketCap) },
    { label: "BTC Dominance", value: `${data.btcDominance}%` },
    { label: "ETH Dominance", value: `${data.ethDominance}%` },
    { label: "Stablecoin MCap", value: formatPrice(data.stablecoinMarketCap) },
    { label: "DeFi TVL", value: formatPrice(data.defiTvl) },
    { label: "DEX Volume (24h)", value: formatPrice(data.dexVolume) },
  ];

  return (
    <Card>
      <div className="mb-4 flex flex-wrap gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-muted">Crypto Regime</span>
          <p className="text-sm font-medium text-foreground">{data.marketRegime}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-widest text-muted">Alt Risk Appetite</span>
          <p className="text-sm font-medium text-foreground">{data.altcoinRiskAppetite}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-border-subtle bg-surface-elevated p-3">
            <p className="text-[10px] text-muted">{m.label}</p>
            <p className="mt-1 text-sm font-semibold text-foreground">{m.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function CryptoCoinCard({ symbol, name, price, change24h, change7d, marketCap }: {
  symbol: string; name: string; price: number; change24h: number; change7d: number; marketCap: number;
}) {
  return (
    <Card>
      <div className="flex justify-between">
        <div>
          <p className="font-semibold text-foreground">{symbol}</p>
          <p className="text-xs text-muted">{name}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">{formatPrice(price)}</p>
          <p className={cn("text-xs", getChangeColor(change24h))}>{formatPercent(change24h)}</p>
        </div>
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-muted">
        <span>7d: <span className={getChangeColor(change7d)}>{formatPercent(change7d)}</span></span>
        <span>MCap: {formatPrice(marketCap)}</span>
      </div>
    </Card>
  );
}
