import type { CalendarEvent } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { cn, getRiskColor } from "@/lib/utils";

const importanceColors: Record<string, string> = {
  Low: "border-neutral/30",
  Medium: "border-warning/30",
  High: "border-accent/30",
  Critical: "border-negative/30",
};

export function EconomicCalendarCard({ event }: { event: CalendarEvent }) {
  return (
    <Card className={cn("border-l-2", importanceColors[event.importance])}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-muted">{event.category}</span>
          <h3 className="text-sm font-medium text-foreground">{event.title}</h3>
        </div>
        <div className="text-right text-xs text-muted">
          <p>{event.date}</p>
          <p>{event.time}</p>
        </div>
      </div>
      <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
        <div><span className="text-muted">Previous:</span> {event.previous}</div>
        <div><span className="text-muted">Consensus:</span> {event.consensus}</div>
        <div className="sm:col-span-2"><span className="text-muted">Higher scenario:</span> {event.higherScenario}</div>
        <div className="sm:col-span-2"><span className="text-muted">Lower scenario:</span> {event.lowerScenario}</div>
        <div><span className="text-muted">Vol risk:</span> <span className={cn("rounded border px-1.5 py-0.5 text-[10px]", getRiskColor(event.volatilityRisk))}>{event.volatilityRisk}</span></div>
        <div><span className="text-muted">Positioning:</span> {event.positioning}</div>
      </div>
      {event.postEventResult && (
        <div className="mt-2 rounded bg-surface-elevated p-2 text-xs">
          <span className="text-muted">Result:</span> {event.postEventResult}
        </div>
      )}
    </Card>
  );
}
