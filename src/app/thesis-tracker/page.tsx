"use client";

import { useState, useEffect } from "react";
import { DashboardLayout, EmptyState } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { ThesisCard } from "@/components/dashboard/ThesisCard";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { EditModal, FormField, inputClass, selectClass, textareaClass } from "@/components/forms/EditModal";
import { localStore } from "@/lib/storage/local-store";
import { generateId } from "@/lib/utils";
import type { Thesis, ThesisDriver, ThesisStatus } from "@/types";
import { Plus, Trash2, Pencil } from "lucide-react";

const emptyThesis = (): Thesis => ({
  id: generateId(),
  asset: "",
  assetType: "equity",
  coreThesis: "",
  narrative: "",
  majorCatalysts: [],
  marketPricingIn: "",
  upsideRepricing: [],
  keyRisks: [],
  invalidatingConditions: [],
  dataToChangeView: [],
  expectedTimeframe: "6-12 months",
  driver: "Fundamental",
  overvaluationConditions: "",
  undervaluationConditions: "",
  status: "Active",
});

export default function ThesisTrackerPage() {
  const [theses, setTheses] = useState<Thesis[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Thesis | null>(null);
  const [form, setForm] = useState<Thesis>(emptyThesis());

  useEffect(() => { setTheses(localStore.getTheses()); }, []);

  const save = (updated: Thesis[]) => { setTheses(updated); localStore.setTheses(updated); };

  const openCreate = () => { setEditing(null); setForm(emptyThesis()); setModalOpen(true); };
  const openEdit = (t: Thesis) => { setEditing(t); setForm({ ...t }); setModalOpen(true); };

  const parseList = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

  const saveThesis = () => {
    if (!form.asset || !form.coreThesis) return;
    const normalized = { ...form, asset: form.asset.toUpperCase() };
    save(editing ? theses.map((t) => t.id === normalized.id ? normalized : t) : [...theses, normalized]);
    setModalOpen(false);
  };

  return (
    <DashboardLayout>
      <Header title="Thesis Tracker" subtitle="Structured investment theses with invalidation conditions" isMock />

      <div className="mb-4 flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-xs text-accent"><Plus className="h-4 w-4" /> Add Thesis</button>
      </div>

      {theses.length === 0 ? (
        <EmptyState title="No theses tracked" description="Create structured theses with catalysts, risks, and invalidation conditions." />
      ) : (
        <div className="space-y-4">
          {theses.map((thesis) => (
            <div key={thesis.id}>
              <ThesisCard thesis={thesis} />
              <div className="mt-2 flex flex-wrap gap-2">
                {(["Active", "Strengthening", "Weakening", "Under Review", "Invalidated"] as ThesisStatus[]).map((s) => (
                  <button key={s} onClick={() => save(theses.map((t) => t.id === thesis.id ? { ...t, status: s } : t))} className={`rounded px-2 py-1 text-[10px] ${thesis.status === s ? "bg-accent/20 text-accent" : "bg-surface-elevated text-muted"}`}>{s}</button>
                ))}
                <button onClick={() => openEdit(thesis)} className="ml-auto text-muted"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => save(theses.filter((t) => t.id !== thesis.id))} className="text-negative"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <EditModal title={editing ? `Edit ${form.asset}` : "Add Thesis"} open={modalOpen} onClose={() => setModalOpen(false)} onSave={saveThesis} wide>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Asset"><input className={inputClass} value={form.asset} onChange={(e) => setForm({ ...form, asset: e.target.value })} /></FormField>
          <FormField label="Asset Type">
            <select className={selectClass} value={form.assetType} onChange={(e) => setForm({ ...form, assetType: e.target.value as "equity" | "crypto" })}>
              <option value="equity">Equity</option><option value="crypto">Crypto</option>
            </select>
          </FormField>
          <FormField label="Driver">
            <select className={selectClass} value={form.driver} onChange={(e) => setForm({ ...form, driver: e.target.value as ThesisDriver })}>
              {(["Momentum", "Fundamental", "Macro", "Liquidity", "Narrative"] as ThesisDriver[]).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </FormField>
          <FormField label="Expected Timeframe"><input className={inputClass} value={form.expectedTimeframe} onChange={(e) => setForm({ ...form, expectedTimeframe: e.target.value })} /></FormField>
          <FormField label="Core Thesis"><textarea className={textareaClass} value={form.coreThesis} onChange={(e) => setForm({ ...form, coreThesis: e.target.value })} /></FormField>
          <FormField label="Narrative"><textarea className={textareaClass} value={form.narrative} onChange={(e) => setForm({ ...form, narrative: e.target.value })} /></FormField>
          <FormField label="Market Pricing In"><textarea className={textareaClass} value={form.marketPricingIn} onChange={(e) => setForm({ ...form, marketPricingIn: e.target.value })} /></FormField>
          <FormField label="Major Catalysts (one per line)"><textarea className={textareaClass} value={form.majorCatalysts.join("\n")} onChange={(e) => setForm({ ...form, majorCatalysts: parseList(e.target.value) })} /></FormField>
          <FormField label="Upside Repricing (one per line)"><textarea className={textareaClass} value={form.upsideRepricing.join("\n")} onChange={(e) => setForm({ ...form, upsideRepricing: parseList(e.target.value) })} /></FormField>
          <FormField label="Key Risks (one per line)"><textarea className={textareaClass} value={form.keyRisks.join("\n")} onChange={(e) => setForm({ ...form, keyRisks: parseList(e.target.value) })} /></FormField>
          <FormField label="Invalidating Conditions (one per line)"><textarea className={textareaClass} value={form.invalidatingConditions.join("\n")} onChange={(e) => setForm({ ...form, invalidatingConditions: parseList(e.target.value) })} /></FormField>
          <FormField label="Data That Would Change View (one per line)"><textarea className={textareaClass} value={form.dataToChangeView.join("\n")} onChange={(e) => setForm({ ...form, dataToChangeView: parseList(e.target.value) })} /></FormField>
          <FormField label="Overvaluation Conditions"><textarea className={textareaClass} value={form.overvaluationConditions} onChange={(e) => setForm({ ...form, overvaluationConditions: e.target.value })} /></FormField>
          <FormField label="Undervaluation Conditions"><textarea className={textareaClass} value={form.undervaluationConditions} onChange={(e) => setForm({ ...form, undervaluationConditions: e.target.value })} /></FormField>
        </div>
      </EditModal>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
