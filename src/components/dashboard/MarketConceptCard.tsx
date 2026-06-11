import Link from "next/link";
import type { MarketConcept } from "@/types";
import { Card } from "../layout/DashboardLayout";

export function MarketConceptCard({ concept }: { concept: MarketConcept }) {
  return (
    <Link href={`/concepts/${concept.slug}`}>
      <Card className="h-full transition-colors hover:border-accent/50 hover:bg-surface-elevated/50">
        <span className="text-[10px] uppercase tracking-wider text-muted">{concept.category}</span>
        <h3 className="mt-1 text-sm font-medium text-foreground">{concept.title}</h3>
        <p className="mt-2 text-xs text-muted line-clamp-2">{concept.definition}</p>
        <p className="mt-2 text-[10px] text-accent">Signal: {concept.signalStrength}</p>
      </Card>
    </Link>
  );
}
