"use client";

import { DashboardLayout, PageSection, Card } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { AIStockCard } from "@/components/dashboard/AIStockCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { mockAISector } from "@/lib/mock/data";

export default function AISectorPage() {
  const data = mockAISector;

  return (
    <DashboardLayout>
      <Header title="AI Sector Intelligence" subtitle="Semiconductor, infrastructure, and AI theme tracking" lastUpdated={data.lastUpdated} isMock={data.isMock} />

      <PageSection title="Executive Summary">
        <Card>
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div><span className="text-muted text-xs">Sector Leadership</span><p className="mt-1">{data.executiveSummary.sectorLeadership}</p></div>
            <div><span className="text-muted text-xs">CapEx Trends</span><p className="mt-1">{data.executiveSummary.capexTrends}</p></div>
            <div><span className="text-muted text-xs">Semi Demand</span><p className="mt-1">{data.executiveSummary.semiDemand}</p></div>
            <div><span className="text-muted text-xs">Cloud Spending</span><p className="mt-1">{data.executiveSummary.cloudSpending}</p></div>
            <div><span className="text-muted text-xs">Earnings Revisions</span><p className="mt-1">{data.executiveSummary.earningsRevisions}</p></div>
            <div><span className="text-muted text-xs">Valuation Risk</span><p className="mt-1">{data.executiveSummary.valuationRisk}</p></div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <span className="text-muted text-xs">Emerging Narratives</span>
              <ul className="mt-1 list-disc list-inside text-sm">{data.executiveSummary.emergingNarratives.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
            <div>
              <span className="text-muted text-xs">Supply Chain Risks</span>
              <ul className="mt-1 list-disc list-inside text-sm">{data.executiveSummary.supplyChainRisks.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          </div>
        </Card>
      </PageSection>

      <PageSection title="AI Themes">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.themes.map((t) => (
            <Card key={t.name}>
              <p className="text-sm font-medium">{t.name}</p>
              <p className="text-lg font-bold text-accent">{t.strength}/100</p>
              <p className="text-xs text-muted mt-1">{t.note}</p>
            </Card>
          ))}
        </div>
      </PageSection>

      <PageSection title="AI Stocks">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.stocks.map((s) => <AIStockCard key={s.ticker} stock={s} />)}
        </div>
      </PageSection>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
