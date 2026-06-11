"use client";

import { useState } from "react";
import type { MarketMovingEvent } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { NarrativeStrengthBadge } from "../ui/Badges";
import { FactAnalysisPanel } from "../ui/FactAnalysisPanel";
import { cn, formatTimestamp, getSentimentColor } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

export function NewsIntelligenceCard({ event, rank }: { event: MarketMovingEvent; rank?: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="p-0 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-start gap-3 p-4 text-left hover:bg-surface-elevated/50 transition-colors"
      >
        {rank && (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-accent/20 text-xs font-bold text-accent">
            {rank}
          </span>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("rounded border px-2 py-0.5 text-[10px] font-medium uppercase", getSentimentColor(event.sentiment))}>
              {event.sentiment}
            </span>
            <span className="text-[10px] text-muted">{event.source} · {formatTimestamp(event.publishedAt)}</span>
          </div>
          <h3 className="mt-1.5 text-sm font-medium text-foreground leading-snug">{event.headline}</h3>
          <p className="mt-1 text-xs text-muted line-clamp-2">{event.summary}</p>
        </div>
        {expanded ? <ChevronUp className="h-4 w-4 text-muted shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted shrink-0" />}
      </button>
      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-3 space-y-3 text-xs">
          <FactAnalysisPanel
            fact={`${event.headline} — reported by ${event.source}.`}
            factSource={event.source}
            factTimestamp={event.publishedAt}
            analysis={`${event.summary} Sentiment: ${event.sentiment}. Second-order: ${event.secondOrderEffects}`}
            confidence={event.confidence}
          />
          <div className="flex flex-wrap gap-2">
            {event.assetClasses.map((ac) => (
              <span key={ac} className="rounded bg-surface-elevated px-2 py-0.5 text-muted">{ac}</span>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2"><span className="text-muted">Narrative:</span> <NarrativeStrengthBadge strength={event.narrativeStrength} /></div>
            <div><span className="text-muted">Key risk:</span> <span className="text-warning">{event.keyRisk}</span></div>
            <div><span className="text-muted">Concept:</span> <span className="text-accent">{event.relatedConcept}</span></div>
          </div>
        </div>
      )}
    </Card>
  );
}
