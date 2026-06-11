"use client";

import { DashboardLayout, PageSection, Card } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { MacroMetricCard } from "@/components/dashboard/MacroMetricCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { mockMacro } from "@/lib/mock/data";

export default function MacroPage() {
  const data = mockMacro;

  return (
    <DashboardLayout>
      <Header title="Macro Dashboard" subtitle="Growth, inflation, liquidity, and policy intelligence" lastUpdated={data.lastUpdated} isMock={data.isMock} />

      <PageSection title="Macro Regime Summary">
        <Card>
          <div className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(data.regimeSummary).map(([key, value]) => (
              <div key={key}>
                <span className="text-[10px] uppercase tracking-wider text-muted">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                <p className="mt-1 text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </Card>
      </PageSection>

      <PageSection title="Key Metrics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.metrics.map((m) => <MacroMetricCard key={m.id} metric={m} />)}
        </div>
      </PageSection>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
