"use client";

import { DashboardLayout, PageSection, Card } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { MarketRegimeCard } from "@/components/dashboard/MarketRegimeCard";
import { MacroBiasCard } from "@/components/dashboard/MacroBiasCard";
import { MarketSummaryCard } from "@/components/dashboard/MarketSummaryCard";
import { NewsIntelligenceCard } from "@/components/dashboard/NewsIntelligenceCard";
import { RiskSignalCard } from "@/components/dashboard/RiskSignalCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { mockGlobalDashboard } from "@/lib/mock/data";
import { cn, formatPercent, getChangeColor } from "@/lib/utils";

export default function GlobalDashboardPage() {
  const data = mockGlobalDashboard;

  return (
    <DashboardLayout>
      <Header
        title="Global Dashboard"
        subtitle="Daily market intelligence command center"
        lastUpdated={data.lastUpdated}
        isMock={data.isMock}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <MarketRegimeCard regime={data.regime} />
        <MacroBiasCard bias={data.macroBias} />
        <Card className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-muted">Equity Tape</p>
          <p className="mt-2 text-lg font-semibold">{data.equityTape}</p>
        </Card>
        <Card className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-muted">Crypto Tape</p>
          <p className="mt-2 text-lg font-semibold">{data.cryptoTape}</p>
        </Card>
      </div>

      <PageSection title="Market Snapshot">
        <MarketSummaryCard equityTape={data.equityTape} cryptoTape={data.cryptoTape} quotes={data.quotes} />
      </PageSection>

      <PageSection title="Executive Summary">
        <Card>
          <p className="text-sm leading-relaxed text-foreground">{data.executiveSummary}</p>
        </Card>
      </PageSection>

      <PageSection title="Top 5 Market-Moving Events">
        <div className="space-y-3">
          {data.topEvents.map((event, i) => (
            <NewsIntelligenceCard key={event.id} event={event} rank={i + 1} />
          ))}
        </div>
      </PageSection>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <PageSection title="Why Markets Moved">
          <Card><p className="text-sm text-foreground leading-relaxed">{data.whyMarketsMoved}</p></Card>
        </PageSection>
        <PageSection title="Cross-Asset Read-Through">
          <Card><p className="text-sm text-foreground leading-relaxed">{data.crossAssetReadThrough}</p></Card>
        </PageSection>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <PageSection title="Key Risks">
          <Card>
            <ul className="list-disc list-inside text-sm space-y-2 text-foreground">
              {data.keyRisks.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </Card>
        </PageSection>
        <PageSection title="What to Watch Next">
          <Card>
            <ul className="list-disc list-inside text-sm space-y-2 text-foreground">
              {data.whatToWatch.map((w) => <li key={w}>{w}</li>)}
            </ul>
          </Card>
        </PageSection>
        <PageSection title="Upcoming Catalysts">
          <Card>
            <ul className="list-disc list-inside text-sm space-y-2 text-foreground">
              {data.upcomingCatalysts.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </Card>
        </PageSection>
      </div>

      <PageSection title="Sector Leadership">
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-surface-elevated text-left text-[10px] uppercase tracking-wider text-muted">
                <th className="px-4 py-3">Sector</th>
                <th className="px-4 py-3">Performance</th>
                <th className="px-4 py-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {data.sectorLeadership.map((s) => (
                <tr key={s.sector} className="border-b border-border-subtle">
                  <td className="px-4 py-3 font-medium">{s.sector}</td>
                  <td className={cn("px-4 py-3 font-medium", getChangeColor(s.performance))}>{formatPercent(s.performance)}</td>
                  <td className="px-4 py-3 text-muted">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection title="Major Risk Signals">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.riskSignals.map((s) => <RiskSignalCard key={s.id} signal={s} />)}
        </div>
      </PageSection>

      <div className="mt-8">
        <TestUnderstandingButton />
      </div>
    </DashboardLayout>
  );
}
