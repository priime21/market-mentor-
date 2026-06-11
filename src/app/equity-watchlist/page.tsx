"use client";

import { useState, useEffect } from "react";
import { DashboardLayout, PageSection, Card, EmptyState } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { EquityWatchlistTable } from "@/components/dashboard/EquityWatchlistTable";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { EditModal, FormField, inputClass, selectClass, textareaClass } from "@/components/forms/EditModal";
import { localStore } from "@/lib/storage/local-store";
import { generateId } from "@/lib/utils";
import type { EquityWatchlistItem, RiskLevel } from "@/types";
import { Plus, Trash2, Pencil } from "lucide-react";

const mockLiveData: Record<string, Partial<EquityWatchlistItem>> = {
  NVDA: { price: 128.45, dailyMove: 2.34, weeklyMove: 5.8, relativeStrength: 1.45, volume: "Above avg", latestNews: "Datacenter demand update", upcomingEarnings: "Aug 2026", latestCatalyst: "Blackwell ramp", read: "Bullish", riskSignals: ["Capex peak risk"], thesisStatus: "Active", whatToWatch: "Hyperscaler capex guides" },
  AAPL: { price: 198.32, dailyMove: 0.45, weeklyMove: 1.2, relativeStrength: 0.95, volume: "Average", latestNews: "Services growth beat", upcomingEarnings: "Jul 2026", latestCatalyst: "WWDC AI features", read: "Neutral", riskSignals: ["China demand"], thesisStatus: "Active", whatToWatch: "China revenue trend" },
};

const emptyItem = (): EquityWatchlistItem => ({
  id: generateId(),
  ticker: "",
  company: "",
  sector: "",
  marketCap: "",
  notes: "",
  thesis: "",
  riskLevel: "Medium",
  catalystWatch: "",
  valuationNotes: "",
  invalidatingConditions: "",
});

export default function EquityWatchlistPage() {
  const [items, setItems] = useState<EquityWatchlistItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<EquityWatchlistItem | null>(null);
  const [form, setForm] = useState<EquityWatchlistItem>(emptyItem());

  useEffect(() => {
    const stored = localStore.getEquityWatchlist();
    setItems(stored.map((item) => ({ ...item, ...mockLiveData[item.ticker] })));
  }, []);

  const save = (updated: EquityWatchlistItem[]) => {
    const persisted = updated.map(({ price, dailyMove, weeklyMove, relativeStrength, volume, latestNews, upcomingEarnings, latestCatalyst, read, riskSignals, thesisStatus, whatToWatch, ...rest }) => rest);
    localStore.setEquityWatchlist(persisted);
    setItems(updated.map((item) => ({ ...item, ...mockLiveData[item.ticker] })));
  };

  const openCreate = () => { setEditing(null); setForm(emptyItem()); setModalOpen(true); };
  const openEdit = (item: EquityWatchlistItem) => { setEditing(item); setForm({ ...item }); setModalOpen(true); };

  const saveItem = () => {
    if (!form.ticker || !form.company) return;
    const normalized = { ...form, ticker: form.ticker.toUpperCase(), ...mockLiveData[form.ticker.toUpperCase()] };
    save(editing ? items.map((i) => i.id === normalized.id ? normalized : i) : [...items, normalized]);
    setModalOpen(false);
  };

  const removeItem = (id: string) => save(items.filter((i) => i.id !== id));

  return (
    <DashboardLayout>
      <Header title="Equity Watchlist" subtitle="Track personal stock positions and thesis alignment" isMock />

      <div className="mb-4 flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-xs text-accent hover:bg-accent/30">
          <Plus className="h-4 w-4" /> Add Stock
        </button>
      </div>

      {items.length === 0 ? (
        <EmptyState title="No stocks in watchlist" description="Add stocks to track price action, catalysts, and thesis alignment." />
      ) : (
        <>
          <EquityWatchlistTable items={items} />
          <PageSection title="Detailed Views">
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((item) => (
                <Card key={item.id}>
                  <div className="flex justify-between">
                    <h3 className="font-semibold">{item.ticker} — {item.company}</h3>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(item)} className="text-muted hover:text-foreground"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => removeItem(item.id)} className="text-negative hover:text-negative/80"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <div className="mt-3 grid gap-2 text-xs">
                    <div><span className="text-muted">Sector:</span> {item.sector} · <span className="text-muted">MCap:</span> {item.marketCap}</div>
                    <div><span className="text-muted">Thesis:</span> {item.thesis}</div>
                    <div><span className="text-muted">Notes:</span> {item.notes}</div>
                    <div><span className="text-muted">Catalyst:</span> {item.catalystWatch}</div>
                    <div><span className="text-muted">Valuation:</span> {item.valuationNotes}</div>
                    <div><span className="text-muted">Invalidating:</span> {item.invalidatingConditions}</div>
                    <div><span className="text-muted">Watch:</span> {item.whatToWatch ?? item.catalystWatch}</div>
                  </div>
                </Card>
              ))}
            </div>
          </PageSection>
        </>
      )}

      <EditModal title={editing ? `Edit ${form.ticker}` : "Add Stock"} open={modalOpen} onClose={() => setModalOpen(false)} onSave={saveItem} wide>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Ticker"><input className={inputClass} value={form.ticker} onChange={(e) => setForm({ ...form, ticker: e.target.value })} /></FormField>
          <FormField label="Company"><input className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></FormField>
          <FormField label="Sector"><input className={inputClass} value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} /></FormField>
          <FormField label="Market Cap"><input className={inputClass} value={form.marketCap} onChange={(e) => setForm({ ...form, marketCap: e.target.value })} /></FormField>
          <FormField label="Risk Level">
            <select className={selectClass} value={form.riskLevel} onChange={(e) => setForm({ ...form, riskLevel: e.target.value as RiskLevel })}>
              {(["Low", "Medium", "High", "Critical"] as RiskLevel[]).map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </FormField>
          <FormField label="Catalyst Watch"><input className={inputClass} value={form.catalystWatch} onChange={(e) => setForm({ ...form, catalystWatch: e.target.value })} /></FormField>
          <FormField label="Thesis"><textarea className={textareaClass} value={form.thesis} onChange={(e) => setForm({ ...form, thesis: e.target.value })} /></FormField>
          <FormField label="Notes"><textarea className={textareaClass} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></FormField>
          <FormField label="Valuation Notes"><textarea className={textareaClass} value={form.valuationNotes} onChange={(e) => setForm({ ...form, valuationNotes: e.target.value })} /></FormField>
          <FormField label="Invalidating Conditions"><textarea className={textareaClass} value={form.invalidatingConditions} onChange={(e) => setForm({ ...form, invalidatingConditions: e.target.value })} /></FormField>
        </div>
      </EditModal>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
