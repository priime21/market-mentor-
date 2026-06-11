import type { MacroBias } from "@/types";
import { Card } from "../layout/DashboardLayout";

export function MacroBiasCard({ bias }: { bias: MacroBias }) {
  return (
    <Card className="text-center">
      <p className="text-[10px] uppercase tracking-widest text-muted">Macro Bias</p>
      <p className="mt-2 text-lg font-semibold text-foreground">{bias}</p>
    </Card>
  );
}
