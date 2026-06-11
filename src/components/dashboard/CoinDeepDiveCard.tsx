"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import type { CoinDeepDiveData } from "@/types";
import { Card } from "../layout/DashboardLayout";
import { RiskSignalCard } from "./RiskSignalCard";
import { NarrativeStrengthBadge } from "../ui/Badges";
import { formatPrice, formatPercent, cn, getChangeColor } from "@/lib/utils";

export function CoinDeepDiveCard({ data }: { data: CoinDeepDiveData }) {
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">{data.symbol}</h2>
            <p className="text-sm text-muted">{data.name}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold">{formatPrice(data.price)}</p>
            <p className={cn("text-sm font-medium", getChangeColor(data.change24h))}>{formatPercent(data.change24h)} (24h)</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="mb-3 text-sm font-medium text-muted">Price (30d)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data.priceChart}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#8b919e" />
              <YAxis tick={{ fontSize: 10 }} stroke="#8b919e" domain={["auto", "auto"]} />
              <Tooltip contentStyle={{ background: "#1a1d26", border: "1px solid #2a2f3a" }} />
              <Area type="monotone" dataKey="price" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="mb-3 text-sm font-medium text-muted">Market Cap (30d)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data.marketCapChart}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#8b919e" />
              <YAxis tick={{ fontSize: 10 }} stroke="#8b919e" tickFormatter={(v) => `$${(v / 1e9).toFixed(0)}B`} />
              <Tooltip contentStyle={{ background: "#1a1d26", border: "1px solid #2a2f3a" }} formatter={(v: number) => [`$${(v / 1e9).toFixed(2)}B`, "MCap"]} />
              <Area type="monotone" dataKey="marketCap" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="mb-3 text-sm font-medium text-muted">Volume (30d)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data.volumeChart}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#8b919e" />
              <YAxis tick={{ fontSize: 10 }} stroke="#8b919e" />
              <Tooltip contentStyle={{ background: "#1a1d26", border: "1px solid #2a2f3a" }} />
              <Line type="monotone" dataKey="volume" stroke="#22c55e" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <h3 className="text-sm font-medium text-muted mb-2">Tokenomics</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between"><span className="text-muted">Circulating</span><span>{data.tokenomics.circulating}</span></div>
            <div className="flex justify-between"><span className="text-muted">Total Supply</span><span>{data.tokenomics.totalSupply}</span></div>
            <div className="flex justify-between"><span className="text-muted">Max Supply</span><span>{data.tokenomics.maxSupply}</span></div>
            <div className="flex justify-between"><span className="text-muted">Inflation</span><span>{data.tokenomics.inflation}</span></div>
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-muted mb-2">FDV vs Circulating</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between"><span className="text-muted">Circulating MCap</span><span>{formatPrice(data.fdvVsCirculating.circulating)}</span></div>
            <div className="flex justify-between"><span className="text-muted">FDV</span><span>{formatPrice(data.fdvVsCirculating.fdv)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Ratio</span><span>{data.fdvVsCirculating.ratio.toFixed(2)}x</span></div>
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-muted mb-2">On-Chain Placeholders</h3>
          <div className="space-y-1 text-xs text-muted">
            <p>Unlocks: {data.tokenUnlockPlaceholder}</p>
            <p>Holders: {data.holderConcentrationPlaceholder}</p>
            <p>Whales: {data.whaleMovementPlaceholder}</p>
            <p>Flows: {data.exchangeFlowsPlaceholder}</p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-sm font-medium text-muted">Narrative Strength</h3>
          <NarrativeStrengthBadge strength={data.narrativeStrength} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-medium text-muted mb-1">Recent Catalysts</h4>
            <ul className="list-disc list-inside text-xs space-y-1">{data.recentCatalysts.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs font-medium text-muted mb-1">What to Watch</h4>
            <ul className="list-disc list-inside text-xs space-y-1">{data.whatToWatch.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {data.riskDashboard.map((r) => <RiskSignalCard key={r.id} signal={r} />)}
      </div>
    </div>
  );
}
