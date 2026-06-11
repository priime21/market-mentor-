import type { NewsItem } from "@/types";

const base = (id: string, headline: string, category: string, score: number, sentiment: NewsItem["sentiment"] = "Neutral"): NewsItem => ({
  id,
  headline,
  source: "Demo Intelligence Feed",
  publishedAt: "2026-06-11T12:00:00Z",
  category,
  summary: `Institutional read: ${headline}. Cross-asset implications under review. Demo analysis — not live wire.`,
  assetsAffected: ["Multi-asset"],
  marketImpact: "Moderate cross-asset read-through pending confirmation",
  sentiment,
  confidence: "Medium",
  narrativeStrength: 55 + (score % 30),
  secondOrderEffects: "Second-order effects include positioning shifts and volatility repricing",
  signalVsNoise: score > 70 ? "High" : "Medium",
  relatedWatchlist: [],
  importanceScore: score,
});

export const expandedMockNews: NewsItem[] = [
  base("n-macro", "Global Growth Outlook Revised Lower on Services Deceleration", "Global Macro", 80, "Bearish"),
  base("n-fed", "Fed Officials Signal Patience on Rate Cuts Amid Mixed Data", "Federal Reserve", 92, "Neutral"),
  base("n-eq", "S&P 500 Breadth Improves but Leadership Remains Narrow", "Equities", 75, "Neutral"),
  base("n-ai", "Hyperscaler Capex Guides Point to Sustained AI Infrastructure Build", "AI", 88, "Bullish"),
  base("n-semi", "Advanced Node Capacity Constraints Easing Per Supply Chain Checks", "Semiconductors", 82, "Bullish"),
  base("n-bigtech", "Big Tech Cloud Margins Under Scrutiny as AI Spend Accelerates", "Big Tech", 79, "Neutral"),
  base("n-btc", "Bitcoin Spot ETF Sees Largest Daily Inflow in Three Weeks", "Bitcoin", 85, "Bullish"),
  base("n-eth", "Ethereum L2 Activity Hits Record as Gas Fees Compress", "Ethereum", 72, "Bullish"),
  base("n-sol", "Solana Network Transactions Surge on Memecoin Activity", "Solana", 68, "Neutral"),
  base("n-alt", "Altcoin Beta Remains Subdued Despite BTC Strength", "Altcoins", 65, "Neutral"),
  base("n-reg", "EU MiCA Stablecoin Rules Advance to Final Implementation Phase", "Regulation", 78, "Neutral"),
  base("n-etf", "Spot BTC ETF AUM Approaches New Milestone", "ETFs and Institutions", 83, "Bullish"),
  base("n-stable", "Stablecoin Supply Expands $3B Over Two Weeks", "Stablecoins", 70, "Bullish"),
  base("n-defi", "DeFi TVL Stabilizes After Protocol Migration Wave", "DeFi", 62, "Neutral"),
  base("n-unlock", "Major Token Unlock Scheduled Next Week — $840M FDV Impact", "Token Unlocks", 74, "Bearish"),
  base("n-exch", "Exchange Reserves Decline Across Top Tier Platforms", "Exchanges", 66, "Bullish"),
  base("n-hack", "Cross-Chain Bridge Exploit Contained — $12M at Risk", "Hacks and Exploits", 90, "Bearish"),
  base("n-geo", "Geopolitical Tensions Elevate Energy Risk Premium", "Geopolitics", 86, "Bearish"),
  base("n-energy", "Oil Rises on Supply Disruption Concerns", "Energy and Commodities", 77, "Bullish"),
  base("n-credit", "Credit Spreads Tighten as Financial Conditions Ease", "Global Macro", 78, "Bullish"),
];

/** Deduplicate by normalized headline */
export function dedupeNews(items: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.headline.toLowerCase().replace(/\s+/g, " ").trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const mockNews = dedupeNews(expandedMockNews);
