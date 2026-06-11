"use client";

import { DashboardLayout, PageSection } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { MarketConceptCard } from "@/components/dashboard/MarketConceptCard";
import { mockConcepts } from "@/lib/mock/concepts";

export default function ConceptsPage() {
  return (
    <DashboardLayout>
      <Header title="Market Concepts" subtitle="Professional market education library" isMock />

      <PageSection title="Concept Library">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockConcepts.map((c) => <MarketConceptCard key={c.slug} concept={c} />)}
        </div>
      </PageSection>
    </DashboardLayout>
  );
}
