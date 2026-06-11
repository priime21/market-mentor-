"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface EditModalProps {
  title: string;
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  children: React.ReactNode;
  wide?: boolean;
}

export function EditModal({ title, open, onClose, onSave, children, wide }: EditModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className={cn("relative z-10 max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-surface p-5 shadow-xl", wide ? "w-full max-w-3xl" : "w-full max-w-lg")}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          <button onClick={onClose} className="text-muted hover:text-foreground"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3">{children}</div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-lg px-4 py-2 text-xs text-muted hover:text-foreground">Cancel</button>
          <button onClick={onSave} className="rounded-lg bg-accent px-4 py-2 text-xs text-white">Save</button>
        </div>
      </div>
    </div>
  );
}

export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted">{label}</span>
      {children}
    </label>
  );
}

export const inputClass = "w-full rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground";

export const selectClass = inputClass;

export const textareaClass = cn(inputClass, "min-h-[80px]");
