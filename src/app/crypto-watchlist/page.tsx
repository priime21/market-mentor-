"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { DashboardLayout, PageSection, Card, EmptyState } from "@/components/layout/DashboardLayout";
import { Header } from "@/components/layout/Header";
import { TestUnderstandingButton } from "@/components/dashboard/TrainingModeCard";
import { EditModal, FormField, inputClass, selectClass, textareaClass } from "@/components/forms/EditModal";
import { NarrativeStrengthBadge, SignalNoiseBadge } from "@/components/ui/Badges";
import { localStore } from "@/lib/storage/local-store";
import { generateId, formatPrice, formatPercent, cn, getChangeColor, getSentimentColor } from "@/lib/utils";
import type { CryptoWatchlistItem, RiskLevel } from "@/types";
import { Plus, Trash2, Pencil, ExternalLink } from "lucide-react";

const mockCryptoLive: Record<string, Partial<CryptoWatchlistItem>> = {
  BTC: { price: 67245, change24h: 1.34, change7d: 4.2, change30d: 12.5, marketCap: 1_320_000_000_000, fdv: 1_386_000_000_000, circulatingSupply: "19.8M", totalSupply: "21M", volume24h: 28_000_000_000, liquidity: "High", volumeToLiquidity: 0.033, exchangeListings: ["Binance", "Coinbase", "Kraken"], latestCatalyst: "ETF inflows", narrativeStrength: 82, read: "Bullish", signalVsNoise: "High", keyRisk: "Macro sensitivity" },
  SOL: { price: 142.67, change24h: 1.55, change7d: 5.1, change30d: 18.2, marketCap: 66_000_000_000, fdv: 78_000_000_000, circulatingSupply: "462M", totalSupply: "580M", volume24h: 2_800_000_000, liquidity: "Medium-High", volumeToLiquidity: 0.043, exchangeListings: ["Binance", "Coinbase", "OKX"], latestCatalyst: "Network activity", narrativeStrength: 68, read: "Bullish", signalVsNoise: "Medium", keyRisk: "Network outage" },
};

const emptyItem = (): CryptoWatchlistItem => ({
  id: generateId(), coinName: "", ticker: "", chain: "", contractAddress: "", coingeckoId: "", coinmarketcapId: "", dexPairAddress: "",
  narrativeCategory: "", notes: "", thesis: "", entryNotes: "", exitNotes: "", riskLevel: "Medium", targetMarketCapNotes: "", invalidatingConditions: "",
});

export default function CryptoWatchlistPage() {
  const [items, setItems] = useState<CryptoWatchlistItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CryptoWatchlistItem | null>(null);
  const [form, setForm] = useState<CryptoWatchlistItem>(emptyItem());

  useEffect(() => {
    setItems(localStore.getCryptoWatchlist().map((item) => ({ ...item, ...mockCryptoLive[item.ticker] })));
  }, []);

  const save = (updated: CryptoWatchlistItem[]) => {
    const persisted = updated.map(({ price, change24h, change7d, change30d, marketCap, fdv, circulatingSupply, totalSupply, volume24h, liquidity, volumeToLiquidity, exchangeListings, latestCatalyst, narrativeStrength, read, signalVsNoise, keyRisk, ...rest }) => rest);
    localStore.setCryptoWatchlist(persisted);
    setItems(updated.map((item) => ({ ...item, ...mockCryptoLive[item.ticker] })));
  };

  const openCreate = () => { setEditing(null); setForm(emptyItem()); setModalOpen(true); };
  const openEdit = (item: CryptoWatchlistItem) => { setEditing(item); setForm({ ...item }); setModalOpen(true); };

  const saveItem = () => {
    if (!form.ticker || !form.coinName) return;
    const normalized = { ...form, ticker: form.ticker.toUpperCase(), coingeckoId: form.coingeckoId || form.ticker.toLowerCase(), ...mockCryptoLive[form.ticker.toUpperCase()] };
    save(editing ? items.map((i) => i.id === normalized.id ? normalized : i) : [...items, normalized]);
    setModalOpen(false);
  };

  return (
    <DashboardLayout>
      <Header title="Crypto Watchlist" subtitle="Track coins, narratives, and on-chain risk factors" isMock />

      <div className="mb-4 flex justify-end">
        <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-accent/20 px-4 py-2 text-xs text-accent"><Plus className="h-4 w-4" /> Add Coin</button>
      </div>

      {items.length === 0 ? (
        <EmptyState title="No coins in watchlist" description="Add crypto assets to track price, liquidity, and narrative strength." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id}>
              <div className="flex justify-between items-start">
                <div>
                  <Link href={`/crypto/${item.ticker.toLowerCase()}`} className="flex items-center gap-1 font-semibold hover:text-accent">{item.ticker} — {item.coinName} <ExternalLink className="h-3 w-3" /></Link>
                  <p className="text-xs text-muted">{item.chain} · {item.narrativeCategory}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(item)} className="text-muted"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => save(items.filter((i) => i.id !== item.id))} className="text-negative"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="mt-3 flex justify-between">
                <span className="text-lg font-semibold">{item.price ? formatPrice(item.price) : "—"}</span>
                {item.change24h != null && <span className={cn("text-sm", getChangeColor(item.change24h))}>{formatPercent(item.change24h)}</span>}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>MCap: {item.marketCap ? formatPrice(item.marketCap) : "—"}</div>
                <div>FDV: {item.fdv ? formatPrice(item.fdv) : "—"}</div>
                <div className="flex items-center gap-1">Narrative: {item.narrativeStrength != null && <NarrativeStrengthBadge strength={item.narrativeStrength} />}</div>
                <div className="flex items-center gap-1">Signal: {item.signalVsNoise && <SignalNoiseBadge quality={item.signalVsNoise} />}</div>
                {item.read && <span className={cn("rounded border px-1.5 py-0.5 text-[10px] w-fit", getSentimentColor(item.read))}>{item.read}</span>}
              </div>
              <p className="mt-2 text-xs text-muted"><span className="text-foreground">Thesis:</span> {item.thesis}</p>
            </Card>
          ))}
        </div>
      )}

      <EditModal title={editing ? `Edit ${form.ticker}` : "Add Coin"} open={modalOpen} onClose={() => setModalOpen(false)} onSave={saveItem} wide>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Coin Name"><input className={inputClass} value={form.coinName} onChange={(e) => setForm({ ...form, coinName: e.target.value })} /></FormField>
          <FormField label="Ticker"><input className={inputClass} value={form.ticker} onChange={(e) => setForm({ ...form, ticker: e.target.value })} /></FormField>
          <FormField label="Chain"><input className={inputClass} value={form.chain} onChange={(e) => setForm({ ...form, chain: e.target.value })} /></FormField>
          <FormField label="Narrative Category"><input className={inputClass} value={form.narrativeCategory} onChange={(e) => setForm({ ...form, narrativeCategory: e.target.value })} /></FormField>
          <FormField label="Contract Address"><input className={inputClass} value={form.contractAddress} onChange={(e) => setForm({ ...form, contractAddress: e.target.value })} /></FormField>
          <FormField label="CoinGecko ID"><input className={inputClass} value={form.coingeckoId} onChange={(e) => setForm({ ...form, coingeckoId: e.target.value })} /></FormField>
          <FormField label="CoinMarketCap ID"><input className={inputClass} value={form.coinmarketcapId} onChange={(e) => setForm({ ...form, coinmarketcapId: e.target.value })} /></FormField>
          <FormField label="DEX Pair Address"><input className={inputClass} value={form.dexPairAddress} onChange={(e) => setForm({ ...form, dexPairAddress: e.target.value })} /></FormField>
          <FormField label="Risk Level">
            <select className={selectClass} value={form.riskLevel} onChange={(e) => setForm({ ...form, riskLevel: e.target.value as RiskLevel })}>
              {(["Low", "Medium", "High", "Critical"] as RiskLevel[]).map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </FormField>
          <FormField label="Thesis"><textarea className={textareaClass} value={form.thesis} onChange={(e) => setForm({ ...form, thesis: e.target.value })} /></FormField>
          <FormField label="Entry Notes"><textarea className={textareaClass} value={form.entryNotes} onChange={(e) => setForm({ ...form, entryNotes: e.target.value })} /></FormField>
          <FormField label="Exit Notes"><textarea className={textareaClass} value={form.exitNotes} onChange={(e) => setForm({ ...form, exitNotes: e.target.value })} /></FormField>
          <FormField label="Target MCap Notes"><textarea className={textareaClass} value={form.targetMarketCapNotes} onChange={(e) => setForm({ ...form, targetMarketCapNotes: e.target.value })} /></FormField>
          <FormField label="Invalidating Conditions"><textarea className={textareaClass} value={form.invalidatingConditions} onChange={(e) => setForm({ ...form, invalidatingConditions: e.target.value })} /></FormField>
          <FormField label="Notes"><textarea className={textareaClass} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></FormField>
        </div>
      </EditModal>

      <div className="mt-8"><TestUnderstandingButton /></div>
    </DashboardLayout>
  );
}
