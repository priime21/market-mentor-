"use client";

import { useState, useEffect } from "react";
import { DashboardLayout, PageSection, Card, EmptyState } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { SavedIntelligenceCard } from "@/components/dashboard/SavedIntelligenceCard";
import { localStore } from "@/lib/storage/local-store";
import { generateId } from "@/lib/utils";
import type { SavedIntelligence } from "@/types";
import { Plus } from "lucide-react";

export default function SavedPage() {
  const [items, setItems] = useState<SavedIntelligence[]>([]);
  const [search, setSearch] = useState("");
  const [folderFilter, setFolderFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", type: "note" as SavedIntelligence["type"], folder: "General", tags: "" });

  useEffect(() => { setItems(localStore.getSaved()); }, []);

  const folders = ["All", ...new Set(items.map((i) => i.folder))];

  const filtered = items.filter((i) => {
    const matchSearch = !search || i.title.toLowerCase().includes(search.toLowerCase()) || i.content.toLowerCase().includes(search.toLowerCase());
    const matchFolder = folderFilter === "All" || i.folder === folderFilter;
    return matchSearch && matchFolder;
  });

  const addItem = () => {
    if (!form.title) return;
    const newItem: SavedIntelligence = {
      id: generateId(),
      title: form.title,
      content: form.content,
      type: form.type,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      folder: form.folder,
      savedAt: new Date().toISOString(),
    };
    const updated = [...items, newItem];
    setItems(updated);
    localStore.setSaved(updated);
    setForm({ title: "", content: "", type: "note", folder: "General", tags: "" });
    setShowForm(false);
  };

  return (
    <DashboardLayout>
      <Header title="Saved Intelligence" subtitle="Personal research library with tags and folders" isMock />

      <div className="mb-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-2">
          <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm w-48" />
          <select value={folderFilter} onChange={(e) => setFolderFilter(e.target.value)} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm">
            {folders.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-xs text-accent">
          <Plus className="h-4 w-4" /> Save Note
        </button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <div className="grid gap-3">
            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm" />
            <textarea placeholder="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm" rows={4} />
            <div className="grid gap-3 sm:grid-cols-3">
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as SavedIntelligence["type"] })} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm">
                <option value="note">Note</option>
                <option value="briefing">Briefing</option>
                <option value="macro">Macro</option>
                <option value="stock">Stock</option>
                <option value="crypto">Crypto</option>
                <option value="thesis">Thesis</option>
              </select>
              <input placeholder="Folder" value={form.folder} onChange={(e) => setForm({ ...form, folder: e.target.value })} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm" />
              <input placeholder="Tags (comma-separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm" />
            </div>
          </div>
          <button onClick={addItem} className="mt-3 rounded-lg bg-accent px-4 py-2 text-xs text-white">Save</button>
        </Card>
      )}

      {filtered.length === 0 ? (
        <EmptyState title="No saved intelligence" description="Save briefings, research notes, and analysis for later reference." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => <SavedIntelligenceCard key={item.id} item={item} />)}
        </div>
      )}
    </DashboardLayout>
  );
}
