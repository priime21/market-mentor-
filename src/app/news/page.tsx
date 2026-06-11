"use client";

import { useState } from "react";
import { DashboardLayout, PageSection } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/layout/DashboardLayout";
import { NarrativeStrengthBadge, SignalNoiseBadge } from "@/components/ui/Badges";
import { mockNews, dedupeNews } from "@/lib/mock/news";
import { cn, formatTimestamp, getSentimentColor } from "@/lib/utils";

const categories = [...new Set(mockNews.map((n) => n.category))];

export default function NewsPage() {
  const [filter, setFilter] = useState("All");
  const sorted = dedupeNews([...mockNews]).sort((a, b) => b.importanceScore - a.importanceScore);
  const filtered = filter === "All" ? sorted : sorted.filter((n) => n.category === filter);

  return (
    <DashboardLayout>
      <Header title="News Intelligence" subtitle="Ranked by market importance, not publication time" isMock />

      <div className="mb-6 flex flex-wrap gap-2">
        <button onClick={() => setFilter("All")} className={cn("rounded-lg px-3 py-1.5 text-xs", filter === "All" ? "bg-accent/20 text-accent" : "bg-surface-elevated text-muted")}>All</button>
        {categories.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={cn("rounded-lg px-3 py-1.5 text-xs", filter === c ? "bg-accent/20 text-accent" : "bg-surface-elevated text-muted")}>{c}</button>
        ))}
      </div>

      <PageSection title="Ranked Intelligence">
        <div className="space-y-4">
          {filtered.map((item, i) => (
            <Card key={item.id}>
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-accent/20 text-xs font-bold text-accent">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded border px-2 py-0.5 text-[10px] font-medium uppercase", getSentimentColor(item.sentiment))}>{item.sentiment}</span>
                    <span className="text-[10px] text-muted">{item.category} · {item.source} · {formatTimestamp(item.publishedAt)}</span>
                    <span className="text-[10px] text-accent">Importance: {item.importanceScore}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-medium">{item.headline}</h3>
                  <p className="mt-1 text-xs text-muted">{item.summary}</p>
                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    <div><span className="text-muted">Impact:</span> {item.marketImpact}</div>
                    <div className="flex items-center gap-2"><span className="text-muted">Narrative:</span> <NarrativeStrengthBadge strength={item.narrativeStrength} /></div>
                    <div className="flex items-center gap-2"><span className="text-muted">Signal:</span> <SignalNoiseBadge quality={item.signalVsNoise} /></div>
                    <div><span className="text-muted">Confidence:</span> {item.confidence}</div>
                    <div className="sm:col-span-2"><span className="text-muted">Second-order:</span> {item.secondOrderEffects}</div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.assetsAffected.map((a) => <span key={a} className="rounded bg-surface-elevated px-2 py-0.5 text-[10px] text-muted">{a}</span>)}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </PageSection>
    </DashboardLayout>
  );
}
