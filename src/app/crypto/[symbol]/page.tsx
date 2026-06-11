"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { CoinDeepDiveCard } from "@/components/dashboard/CoinDeepDiveCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { getMockCoinDeepDive } from "@/lib/mock/data";
import { use } from "react";

export default function CoinDeepDivePage({ params }: { params: Promise<{ symbol: string }> }) {
  const { symbol } = use(params);
  const data = getMockCoinDeepDive(symbol.toUpperCase());

  return (
    <DashboardLayout>
      <Header title={`${data.name} Deep Dive`} subtitle="Tokenomics, liquidity, and risk dashboard" isMock={data.isMock} />
      <CoinDeepDiveCard data={data} />
      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
