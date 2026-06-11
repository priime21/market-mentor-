"use client";

import { formatTimestamp, DEMO_BANNER } from "@/lib/utils";
import { AlertTriangle, Clock } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  lastUpdated?: string;
  isMock?: boolean;
}

export function Header({ title, subtitle, lastUpdated, isMock = true }: HeaderProps) {
  return (
    <header className="mb-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        {lastUpdated && (
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Clock className="h-3.5 w-3.5" />
            <span>Updated {formatTimestamp(lastUpdated)}</span>
          </div>
        )}
      </div>
      {isMock && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{DEMO_BANNER}</span>
        </div>
      )}
    </header>
  );
}
