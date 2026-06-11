import { cn, formatTimestamp } from "@/lib/utils";

interface FactAnalysisPanelProps {
  fact: string;
  factSource: string;
  factTimestamp: string;
  analysis: string;
  confidence?: string;
  isStale?: boolean;
  className?: string;
}

export function FactAnalysisPanel({
  fact,
  factSource,
  factTimestamp,
  analysis,
  confidence,
  isStale,
  className,
}: FactAnalysisPanelProps) {
  return (
    <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
      <div className="rounded-lg border border-border-subtle bg-surface-elevated p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-wider text-positive">Fact</span>
          {isStale && (
            <span className="text-[10px] uppercase tracking-wider text-warning">Stale</span>
          )}
        </div>
        <p className="text-xs leading-relaxed text-foreground">{fact}</p>
        <p className="mt-2 text-[10px] text-muted">
          {factSource} · {formatTimestamp(factTimestamp)}
        </p>
      </div>
      <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-wider text-accent">Analysis</span>
          {confidence && (
            <span className="text-[10px] text-muted">Confidence: {confidence}</span>
          )}
        </div>
        <p className="text-xs leading-relaxed text-foreground">{analysis}</p>
        <p className="mt-2 text-[10px] text-muted italic">AI-generated interpretation — verify against primary sources</p>
      </div>
    </div>
  );
}
