"use client";

import { DashboardLayout, PageSection, Card } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { RiskSignalCard } from "@/components/dashboard/RiskSignalCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { SignalNoiseBadge } from "@/components/ui/Badges";
import { mockMarkets } from "@/lib/mock/data";
import { cn, formatPercent, getChangeColor } from "@/lib/utils";

export default function MarketsPage() {
  const data = mockMarkets;

  return (
    <DashboardLayout>
      <Header title="Markets" subtitle="Broad market overview and sector analysis" lastUpdated={data.lastUpdated} isMock={data.isMock} />

      <PageSection title="Major Indexes">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {data.indexes.map((idx) => (
            <Card key={idx.symbol}>
              <p className="text-[10px] uppercase text-muted">{idx.name}</p>
              <p className="text-lg font-semibold">{idx.price.toLocaleString()}</p>
              <p className={cn("text-xs font-medium", getChangeColor(idx.changePercent))}>{formatPercent(idx.changePercent)}</p>
            </Card>
          ))}
        </div>
      </PageSection>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <PageSection title="Market Breadth">
          <Card>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div><p className="text-2xl font-bold text-positive">{data.breadth.advancers}</p><p className="text-[10px] text-muted">Advancers</p></div>
              <div><p className="text-2xl font-bold text-negative">{data.breadth.decliners}</p><p className="text-[10px] text-muted">Decliners</p></div>
              <div><p className="text-2xl font-bold text-neutral">{data.breadth.unchanged}</p><p className="text-[10px] text-muted">Unchanged</p></div>
            </div>
          </Card>
        </PageSection>
        <PageSection title="VIX">
          <Card className="text-center">
            <p className="text-3xl font-bold">{data.vix.toFixed(2)}</p>
            <p className="text-xs text-muted mt-1">Volatility Index</p>
          </Card>
        </PageSection>
        <PageSection title="DXY">
          <Card className="text-center">
            <p className="text-3xl font-bold">{data.dxy.price.toFixed(2)}</p>
            <p className={cn("text-xs font-medium", getChangeColor(data.dxy.changePercent))}>{formatPercent(data.dxy.changePercent)}</p>
          </Card>
        </PageSection>
      </div>

      <PageSection title="Sector Performance">
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-surface-elevated text-left text-[10px] uppercase tracking-wider text-muted">
                <th className="px-4 py-3">Sector</th>
                <th className="px-4 py-3">Change</th>
                <th className="px-4 py-3">Relative Strength</th>
                <th className="px-4 py-3">Volume</th>
              </tr>
            </thead>
            <tbody>
              {data.sectors.map((s) => (
                <tr key={s.sector} className="border-b border-border-subtle hover:bg-surface-elevated/50">
                  <td className="px-4 py-3 font-medium">{s.sector}</td>
                  <td className={cn("px-4 py-3", getChangeColor(s.changePercent))}>{formatPercent(s.changePercent)}</td>
                  <td className="px-4 py-3">{s.relativeStrength.toFixed(2)}</td>
                  <td className="px-4 py-3 text-muted">{s.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <PageSection title="Treasury Yields">
          <Card>
            <div className="grid grid-cols-2 gap-3">
              {data.treasuryYields.map((y) => (
                <div key={y.symbol} className="rounded-lg bg-surface-elevated p-3">
                  <p className="text-[10px] text-muted">{y.symbol}</p>
                  <p className="text-lg font-semibold">{y.yield.toFixed(2)}%</p>
                  <p className={cn("text-xs", getChangeColor(-y.change))}>{y.change >= 0 ? "+" : ""}{y.change.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </Card>
        </PageSection>
        <PageSection title="Sector Rotation">
          <Card><p className="text-sm text-foreground">{data.rotation}</p></Card>
        </PageSection>
      </div>

      <PageSection title="Leadership & Laggards">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h3 className="text-xs font-medium text-positive mb-2">Leaders</h3>
            <div className="flex flex-wrap gap-2">{data.relativeStrengthLeaders.map((l) => <span key={l} className="rounded bg-positive/10 px-2 py-1 text-xs">{l}</span>)}</div>
          </Card>
          <Card>
            <h3 className="text-xs font-medium text-negative mb-2">Laggards</h3>
            <div className="flex flex-wrap gap-2">{data.relativeStrengthLaggards.map((l) => <span key={l} className="rounded bg-negative/10 px-2 py-1 text-xs">{l}</span>)}</div>
          </Card>
        </div>
      </PageSection>

      <PageSection title="Major Earnings Movers">
        <div className="grid gap-3 sm:grid-cols-3">
          {data.earningsMovers.map((e) => (
            <Card key={e.ticker}>
              <p className="font-semibold">{e.ticker}</p>
              <p className={cn("text-sm font-medium", getChangeColor(e.move))}>{formatPercent(e.move)}</p>
              <p className="text-xs text-muted mt-1">{e.reason}</p>
            </Card>
          ))}
        </div>
      </PageSection>

      <PageSection title="Market Analysis">
        <Card>
          <p className="text-sm text-foreground mb-4">{data.analysis.summary}</p>
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div><span className="text-muted">Primary driver:</span> {data.analysis.primaryDriver}</div>
            <div className="flex items-center gap-2"><span className="text-muted">Signal quality:</span> <SignalNoiseBadge quality={data.analysis.signalQuality} /></div>
            <div className="sm:col-span-3"><span className="text-muted">Invalidation:</span> {data.analysis.invalidation}</div>
          </div>
        </Card>
      </PageSection>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
