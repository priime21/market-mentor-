import type { CryptoAsset } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn, formatPrice, formatPercent, getChangeColor } from "@/lib/utils";

export function CryptoCoinCard({ asset }: { asset: CryptoAsset }) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">{asset.symbol}</p>
          <p className="text-[10px] text-muted">{asset.name}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">{formatPrice(asset.price, asset.price < 1 ? 4 : 2)}</p>
          <p className={cn("text-xs font-medium", getChangeColor(asset.change24h))}>{formatPercent(asset.change24h)}</p>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-muted">
        <div>MCap: {formatPrice(asset.marketCap)}</div>
        <div>Vol: {formatPrice(asset.volume24h)}</div>
        <div>7d: <span className={getChangeColor(asset.change7d)}>{formatPercent(asset.change7d)}</span></div>
      </div>
    </Card>
  );
}

export function CryptoMarketCard({ label, value, subtext }: { label: string; value: string; subtext?: string }) {
  return (
    <Card className="text-center">
      <p className="text-[10px] uppercase tracking-widest text-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold text-foreground">{value}</p>
      {subtext && <p className="mt-0.5 text-[10px] text-muted">{subtext}</p>}
    </Card>
  );
}
