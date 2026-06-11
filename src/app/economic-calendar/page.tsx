"use client";

import { DashboardLayout, PageSection } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { EconomicCalendarCard } from "@/components/dashboard/EconomicCalendarCard";
import { mockCalendar } from "@/lib/mock/data";

export default function EconomicCalendarPage() {
  return (
    <DashboardLayout>
      <Header title="Economic Calendar" subtitle="Upcoming macro, earnings, and regulatory catalysts" isMock />

      <PageSection title="Upcoming Events">
        <div className="space-y-4">
          {mockCalendar.map((e) => <EconomicCalendarCard key={e.id} event={e} />)}
        </div>
      </PageSection>
    </DashboardLayout>
  );
}
