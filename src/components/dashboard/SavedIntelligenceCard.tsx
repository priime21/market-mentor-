import type { SavedIntelligence } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { formatTimestamp } from "@/lib/utils";

export function SavedIntelligenceCard({ item }: { item: SavedIntelligence }) {
  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-muted">{item.type} · {item.folder}</span>
          <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
        </div>
        <span className="text-[10px] text-muted">{formatTimestamp(item.savedAt)}</span>
      </div>
      <p className="mt-2 text-xs text-muted line-clamp-3">{item.content}</p>
      {item.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {item.tags.map((t) => (
            <span key={t} className="rounded bg-surface-elevated px-2 py-0.5 text-[10px] text-muted">{t}</span>
          ))}
        </div>
      )}
    </Card>
  );
}
