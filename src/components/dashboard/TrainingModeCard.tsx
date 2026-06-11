"use client";

import Link from "next/link";
import { Card } from "../layout/DashboardLayout";
import { GraduationCap } from "lucide-react";

export function TrainingModeCard() {
  return (
    <Card className="border-dashed">
      <div className="flex items-center gap-3">
        <GraduationCap className="h-5 w-5 text-muted" />
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">Analyst Self-Assessment</p>
          <p className="text-xs text-muted">Scenario-based questions on market interpretation and second-order effects.</p>
        </div>
        <Link href="/training" className="rounded-lg bg-surface-elevated px-3 py-1.5 text-xs text-foreground hover:bg-border">
          Start
        </Link>
      </div>
    </Card>
  );
}

export function TestUnderstandingButton({ href = "/training" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 py-2 text-xs text-muted hover:text-foreground hover:border-accent/50 transition-colors"
    >
      Test Your Understanding →
    </Link>
  );
}
