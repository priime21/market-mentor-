import type { MarketRegime } from "@/types";
import { Card } from "../layout/DashboardLayout";

const regimeColors: Record<MarketRegime, string> = {
  "Risk-On": "text-positive border-positive/30 bg-positive/10",
  "Risk-Off": "text-negative border-negative/30 bg-negative/10",
  Neutral: "text-neutral border-neutral/30 bg-neutral/10",
  Volatile: "text-warning border-warning/30 bg-warning/10",
  Rotation: "text-accent border-accent/30 bg-accent/10",
  "Liquidity-Driven": "text-accent border-accent/30 bg-accent/10",
};

export function MarketRegimeCard({ regime }: { regime: MarketRegime }) {
  return (
    <Card className="text-center">
      <p className="text-[10px] uppercase tracking-widest text-muted">Market Regime</p>
      <p className={`mt-2 inline-block rounded-lg border px-4 py-2 text-lg font-semibold ${regimeColors[regime]}`}>
        {regime}
      </p>
    </Card>
  );
}
