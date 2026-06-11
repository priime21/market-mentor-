"use client";

import Link from "next/link";
import { DashboardLayout, PageSection, Card } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { CryptoMarketCard, CryptoCoinCard } from "@/components/dashboard/CryptoMarketCard";
import { RiskSignalCard } from "@/components/dashboard/RiskSignalCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { mockCrypto } from "@/lib/mock/data";

export default function CryptoPage() {
  const data = mockCrypto;

  return (
    <DashboardLayout>
      <Header title="Crypto Intelligence" subtitle="On-chain metrics, regime analysis, and regulatory developments" lastUpdated={data.lastUpdated} isMock={data.isMock} />

      <PageSection title="Market Overview">
        <CryptoMarketCard data={data} />
      </PageSection>

      <PageSection title="Major Assets">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {data.assets.map((a) => (
            <Link key={a.symbol} href={`/crypto/${a.symbol.toLowerCase()}`}>
              <CryptoCoinCard {...a} />
            </Link>
          ))}
        </div>
      </PageSection>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <PageSection title="Executive Summary">
          <Card><p className="text-sm">{data.executiveSummary}</p></Card>
        </PageSection>
        <PageSection title="Why Crypto Moved">
          <Card><p className="text-sm">{data.whyCryptoMoved}</p></Card>
        </PageSection>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <PageSection title="Key Risks">
          <Card><ul className="list-disc list-inside text-sm space-y-1">{data.keyRisks.map((r) => <li key={r}>{r}</li>)}</ul></Card>
        </PageSection>
        <PageSection title="What to Watch">
          <Card><ul className="list-disc list-inside text-sm space-y-1">{data.whatToWatch.map((w) => <li key={w}>{w}</li>)}</ul></Card>
        </PageSection>
        <PageSection title="Liquidity Conditions">
          <Card><p className="text-sm">{data.liquidityConditions}</p></Card>
        </PageSection>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <PageSection title="Regulatory Developments">
          <Card><ul className="list-disc list-inside text-sm space-y-1">{data.regulatoryDevelopments.map((r) => <li key={r}>{r}</li>)}</ul></Card>
        </PageSection>
        <PageSection title="Institutional & ETF">
          <Card><ul className="list-disc list-inside text-sm space-y-1">{data.institutionalDevelopments.map((r) => <li key={r}>{r}</li>)}</ul></Card>
        </PageSection>
      </div>

      <PageSection title="Protocol Risks">
        <div className="grid gap-3 sm:grid-cols-2">
          {data.protocolRisks.map((r, i) => (
            <RiskSignalCard key={i} signal={{ id: `pr-${i}`, title: "Protocol Risk", description: r, level: "Medium", assets: ["Crypto"], category: "DeFi" }} />
          ))}
        </div>
      </PageSection>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
