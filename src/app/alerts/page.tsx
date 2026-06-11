"use client";

import { useState, useEffect } from "react";
import { DashboardLayout, PageSection } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { AlertCard } from "@/components/dashboard/AlertCard";
import { Card } from "@/components/layout/DashboardLayout";
import { EditModal, FormField, inputClass, selectClass } from "@/components/forms/EditModal";
import { mockAlerts } from "@/lib/mock/data";
import { localStore } from "@/lib/storage/local-store";
import { generateId } from "@/lib/utils";
import type { AlertRule } from "@/types";
import { Plus, Trash2, Pencil } from "lucide-react";

const CONDITION_TYPES = {
  equity: ["Price above", "Price below", "Daily % move", "Weekly % move", "Volume spike", "RS change", "News mention", "Earnings date"],
  crypto: ["Price above", "Price below", "24h move", "7d move", "Volume spike", "Liquidity drop", "Market cap threshold", "BTC dominance change", "Token unlock"],
  macro: ["CPI release", "PCE release", "FOMC decision", "Treasury yield move", "DXY move", "Oil move", "Jobs report", "Fed speech"],
};

export default function AlertsPage() {
  const [rules, setRules] = useState<AlertRule[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AlertRule | null>(null);
  const [form, setForm] = useState<Partial<AlertRule>>({ type: "equity", isEnabled: true });

  useEffect(() => { setRules(localStore.getAlertRules()); }, []);

  const saveRules = (updated: AlertRule[]) => {
    setRules(updated);
    localStore.setAlertRules(updated);
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ type: "equity", name: "", conditionType: CONDITION_TYPES.equity[0], threshold: "", asset: "", isEnabled: true });
    setModalOpen(true);
  };

  const openEdit = (rule: AlertRule) => {
    setEditing(rule);
    setForm(rule);
    setModalOpen(true);
  };

  const saveRule = () => {
    if (!form.name || !form.conditionType) return;
    const rule: AlertRule = {
      id: editing?.id ?? generateId(),
      type: form.type ?? "equity",
      name: form.name,
      conditionType: form.conditionType,
      threshold: form.threshold ?? "",
      asset: form.asset,
      isEnabled: form.isEnabled ?? true,
      createdAt: editing?.createdAt ?? new Date().toISOString(),
    };
    saveRules(editing ? rules.map((r) => r.id === rule.id ? rule : r) : [...rules, rule]);
    setModalOpen(false);
  };

  const deleteRule = (id: string) => saveRules(rules.filter((r) => r.id !== id));

  return (
    <DashboardLayout>
      <Header title="Alerts" subtitle="Configure triggers and review fired alerts" isMock />

      <div className="mb-4 flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-xs text-accent">
          <Plus className="h-4 w-4" /> Create Alert Rule
        </button>
      </div>

      <PageSection title="Your Alert Rules">
        {rules.length === 0 ? (
          <Card className="text-center py-8 text-sm text-muted">No custom rules yet. Create one above — triggers use demo evaluation until APIs connect.</Card>
        ) : (
          <div className="space-y-2">
            {rules.map((rule) => (
              <Card key={rule.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium">{rule.name}</p>
                  <p className="text-xs text-muted">{rule.type} · {rule.conditionType} {rule.threshold} {rule.asset && `· ${rule.asset}`}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] ${rule.isEnabled ? "text-positive" : "text-muted"}`}>{rule.isEnabled ? "Enabled" : "Disabled"}</span>
                  <button onClick={() => openEdit(rule)} className="text-muted hover:text-foreground"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => deleteRule(rule.id)} className="text-negative"><Trash2 className="h-4 w-4" /></button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </PageSection>

      <PageSection title="Triggered Alerts (Demo)">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockAlerts.filter((a) => a.isActive).map((a) => <AlertCard key={a.id} alert={a} />)}
        </div>
      </PageSection>

      <EditModal title={editing ? "Edit Alert Rule" : "Create Alert Rule"} open={modalOpen} onClose={() => setModalOpen(false)} onSave={saveRule}>
        <FormField label="Name"><input className={inputClass} value={form.name ?? ""} onChange={(e) => setForm({ ...form, name: e.target.value })} /></FormField>
        <FormField label="Type">
          <select className={selectClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as AlertRule["type"], conditionType: CONDITION_TYPES[e.target.value as keyof typeof CONDITION_TYPES][0] })}>
            <option value="equity">Equity</option>
            <option value="crypto">Crypto</option>
            <option value="macro">Macro</option>
          </select>
        </FormField>
        <FormField label="Condition">
          <select className={selectClass} value={form.conditionType} onChange={(e) => setForm({ ...form, conditionType: e.target.value })}>
            {CONDITION_TYPES[form.type ?? "equity"].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </FormField>
        <FormField label="Threshold / Value"><input className={inputClass} placeholder="e.g. 150 or 5%" value={form.threshold ?? ""} onChange={(e) => setForm({ ...form, threshold: e.target.value })} /></FormField>
        <FormField label="Asset (optional)"><input className={inputClass} placeholder="NVDA or BTC" value={form.asset ?? ""} onChange={(e) => setForm({ ...form, asset: e.target.value })} /></FormField>
        <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={form.isEnabled} onChange={(e) => setForm({ ...form, isEnabled: e.target.checked })} /> Enabled</label>
      </EditModal>
    </DashboardLayout>
  );
}
