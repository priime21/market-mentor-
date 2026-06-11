"use client";

import { DashboardLayout, Card } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { mockConcepts } from "@/lib/mock/concepts";
import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export default function ConceptDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const concept = mockConcepts.find((c) => c.slug === slug);
  if (!concept) notFound();

  return (
    <DashboardLayout>
      <Link href="/concepts" className="flex items-center gap-1 text-xs text-muted hover:text-foreground mb-4">
        <ArrowLeft className="h-3 w-3" /> Back to Concepts
      </Link>
      <Header title={concept.title} subtitle={concept.category} isMock />

      <div className="space-y-6">
        <Card>
          <h2 className="text-sm font-medium text-muted mb-2">Definition</h2>
          <p className="text-sm leading-relaxed">{concept.definition}</p>
        </Card>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-sm font-medium text-muted mb-2">Why It Matters</h2>
            <p className="text-sm">{concept.whyItMatters}</p>
          </Card>
          <Card>
            <h2 className="text-sm font-medium text-muted mb-2">How to Interpret</h2>
            <p className="text-sm">{concept.howToInterpret}</p>
          </Card>
        </div>
        <Card>
          <h2 className="text-sm font-medium text-muted mb-2">Example</h2>
          <p className="text-sm">{concept.example}</p>
        </Card>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-sm font-medium text-muted mb-2">Assets Affected</h2>
            <div className="flex flex-wrap gap-2">{concept.assetsAffected.map((a) => <span key={a} className="rounded bg-surface-elevated px-2 py-1 text-xs">{a}</span>)}</div>
          </Card>
          <Card>
            <h2 className="text-sm font-medium text-muted mb-2">Common Analytical Mistake</h2>
            <p className="text-sm text-warning">{concept.commonMistake}</p>
          </Card>
        </div>
        <Card>
          <h2 className="text-sm font-medium text-muted mb-2">Related Indicators</h2>
          <div className="flex flex-wrap gap-2">{concept.relatedIndicators.map((i) => <span key={i} className="rounded bg-accent/10 px-2 py-1 text-xs text-accent">{i}</span>)}</div>
          <p className="mt-3 text-xs text-muted">Signal strength: {concept.signalStrength}</p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
