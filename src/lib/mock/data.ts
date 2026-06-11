import type {
  GlobalDashboardData,
  MarketsData,
  AISectorData,
  MacroData,
  CalendarEvent,
  CryptoDashboardData,
  Alert,
  CoinDeepDiveData,
} from "@/types";
import { mockConcepts } from "./concepts";
import { mockNews } from "./news";

export { mockConcepts, mockNews };

const MOCK_TS = "2026-06-11T14:30:00Z";

export const mockGlobalDashboard: GlobalDashboardData = {
  regime: "Rotation",
  macroBias: "Soft Landing",
  equityTape: "Mixed",
  cryptoTape: "BTC-Led",
  quotes: [
    { symbol: "SPX", name: "S&P 500", price: 5287.42, change: 12.35, changePercent: 0.23, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "NDX", name: "Nasdaq", price: 18642.18, change: -28.54, changePercent: -0.15, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "DJI", name: "Dow Jones", price: 38865.21, change: 156.78, changePercent: 0.41, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "RUT", name: "Russell 2000", price: 2045.67, change: 8.92, changePercent: 0.44, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "BTC", name: "Bitcoin", price: 67245.0, change: 892.5, changePercent: 1.34, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "ETH", name: "Ethereum", price: 3542.18, change: 45.32, changePercent: 1.30, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "SOL", name: "Solana", price: 142.67, change: 2.18, changePercent: 1.55, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "GLD", name: "Gold", price: 2345.80, change: -8.45, changePercent: -0.36, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "WTI", name: "Oil", price: 78.42, change: 1.23, changePercent: 1.59, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "DXY", name: "DXY", price: 104.28, change: -0.32, changePercent: -0.31, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "US10Y", name: "10Y Treasury", price: 4.28, change: -0.03, changePercent: -0.70, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "US2Y", name: "2Y Treasury", price: 4.62, change: -0.02, changePercent: -0.43, source: "Demo", timestamp: MOCK_TS, isMock: true },
    { symbol: "VIX", name: "VIX", price: 14.82, change: -0.45, changePercent: -2.95, source: "Demo", timestamp: MOCK_TS, isMock: true },
  ],
  executiveSummary:
    "Markets are in a rotation regime with mixed equity tape and BTC-led crypto strength. Soft-landing macro bias persists as disinflationary data supports duration while AI capex narratives drive selective tech leadership. Cross-asset read-through suggests moderate risk appetite with elevated sensitivity to upcoming CPI and FOMC communications.",
  topEvents: [
    {
      id: "evt-1",
      headline: "Core CPI Comes In Below Consensus, Reinforcing Disinflation Narrative",
      source: "BLS / Demo Feed",
      publishedAt: "2026-06-10T13:30:00Z",
      assetClasses: ["Equities", "Treasuries", "USD", "Gold"],
      summary: "Core CPI rose 0.2% MoM versus 0.3% expected. Services inflation moderated while shelter remained sticky. Market interpreted as dovish tilt without triggering recession fears.",
      sentiment: "Bullish",
      confidence: "High",
      narrativeStrength: 82,
      secondOrderEffects: "Lower front-end rate expectations may support duration-sensitive growth equities and reduce dollar strength pressure on EM assets.",
      keyRisk: "One print does not confirm trend; shelter lag could re-accelerate.",
      relatedConcept: "Disinflationary Regime",
    },
    {
      id: "evt-2",
      headline: "NVDA Supply Chain Update Signals Continued AI Infrastructure Demand",
      source: "Company IR / Demo Feed",
      publishedAt: "2026-06-10T20:15:00Z",
      assetClasses: ["Semiconductors", "AI Infrastructure", "Cloud"],
      summary: "Management commentary indicated sustained datacenter GPU demand through H2, with hyperscaler capex budgets remaining elevated. Supply constraints easing but lead times still extended.",
      sentiment: "Bullish",
      confidence: "Medium",
      narrativeStrength: 75,
      secondOrderEffects: "Positive read-through for AMD, AVGO, TSM, and power infrastructure plays. May compress valuation concerns for AI enablers.",
      keyRisk: "Capex cycle peak risk if enterprise AI ROI disappoints.",
      relatedConcept: "Sector Rotation",
    },
    {
      id: "evt-3",
      headline: "Bitcoin ETF Flows Turn Positive After Three Weeks of Outflows",
      source: "Demo On-Chain Analytics",
      publishedAt: "2026-06-11T08:00:00Z",
      assetClasses: ["Bitcoin", "Crypto"],
      summary: "Spot BTC ETF net inflows reached $420M daily, reversing prior outflow trend. Institutional positioning suggests renewed risk appetite in crypto complex.",
      sentiment: "Bullish",
      confidence: "Medium",
      narrativeStrength: 68,
      secondOrderEffects: "BTC dominance may rise initially; alt rotation typically follows with lag if liquidity conditions hold.",
      keyRisk: "Flow reversals common near resistance; macro catalysts could invalidate.",
      relatedConcept: "Capital Flows",
    },
    {
      id: "evt-4",
      headline: "ISM Services Misses Expectations, Growth Scare Narrative Gains Traction",
      source: "ISM / Demo Feed",
      publishedAt: "2026-06-09T15:00:00Z",
      assetClasses: ["Equities", "Cyclicals", "Credit"],
      summary: "Services PMI fell to 51.2 vs 53.0 expected. New orders decelerated while employment sub-index weakened. Cyclical sectors underperformed.",
      sentiment: "Bearish",
      confidence: "Medium",
      narrativeStrength: 61,
      secondOrderEffects: "Credit spread widening risk increases; defensive rotation may accelerate if confirmed by payroll data.",
      keyRisk: "Single survey; could be noise rather than trend inflection.",
      relatedConcept: "Growth Scare",
    },
    {
      id: "evt-5",
      headline: "EU Regulatory Framework on Stablecoins Advances to Final Vote",
      source: "Demo Regulatory Feed",
      publishedAt: "2026-06-11T10:30:00Z",
      assetClasses: ["Stablecoins", "DeFi", "Crypto"],
      summary: "MiCA implementation timeline clarified with reserve requirements for major stablecoin issuers. Market assessing liquidity impact on DeFi collateral usage.",
      sentiment: "Neutral",
      confidence: "Low",
      narrativeStrength: 45,
      secondOrderEffects: "Potential migration of liquidity between compliant and non-compliant stablecoins; watch DeFi TVL shifts.",
      keyRisk: "Regulatory overhang may suppress altcoin risk appetite near-term.",
      relatedConcept: "Stablecoin Liquidity",
    },
  ],
  whyMarketsMoved:
    "Equity markets traded mixed as disinflationary CPI supported duration while services PMI weakness introduced growth-scare crosscurrents. Tech leadership narrowed to AI infrastructure names with strong capex visibility. Crypto rallied on ETF inflow reversal and stable risk appetite, with BTC leading and selective alt strength.",
  crossAssetReadThrough:
    "Falling front-end yields and stable credit conditions support risk assets, but rotation rather than broad beta suggests selective positioning. Dollar weakness supports commodities and crypto. Gold paused as real yields stabilized.",
  keyRisks: [
    "Shelter inflation re-acceleration in next CPI print",
    "AI capex ROI disappointment triggering multiple compression",
    "Geopolitical escalation affecting energy and risk premia",
    "Stablecoin regulatory implementation disrupting DeFi liquidity",
    "Credit spread widening if growth data deteriorates further",
  ],
  whatToWatch: [
    "FOMC dot plot and forward guidance",
    "NVDA and hyperscaler earnings for capex confirmation",
    "BTC ETF flow persistence",
    "Initial jobless claims trend",
    "DXY direction near key technical levels",
  ],
  upcomingCatalysts: ["FOMC Decision (Jun 18)", "NVDA Earnings (Aug est.)", "PCE Release (Jun 28)", "BTC Halving Anniversary Effects"],
  sectorLeadership: [
    { sector: "Semiconductors", performance: 1.82, note: "AI infrastructure demand" },
    { sector: "Utilities", performance: 0.95, note: "Defensive + AI power demand" },
    { sector: "Energy", performance: 0.67, note: "Oil strength" },
    { sector: "Consumer Discretionary", performance: -0.45, note: "Growth scare sensitivity" },
    { sector: "Real Estate", performance: -0.72, note: "Rate sensitivity lag" },
  ],
  riskSignals: [
    { id: "rs-1", title: "Narrow Market Leadership", description: "Top 5 stocks driving disproportionate index gains", level: "Medium", assets: ["SPX", "NDX"], category: "Breadth" },
    { id: "rs-2", title: "Crypto Concentration Risk", description: "BTC dominance rising while alt liquidity thins", level: "Medium", assets: ["BTC", "Alts"], category: "Crypto" },
    { id: "rs-3", title: "Yield Curve Steepening", description: "Long-end yields rising faster than front-end", level: "Low", assets: ["Treasuries", "REITs"], category: "Macro" },
  ],
  lastUpdated: MOCK_TS,
  isMock: true,
};

export const mockMarkets: MarketsData = {
  indexes: mockGlobalDashboard.quotes.filter((q) => ["SPX", "NDX", "DJI", "RUT"].includes(q.symbol)),
  sectors: [
    { sector: "Technology", changePercent: 0.45, relativeStrength: 1.12, volume: "Above avg" },
    { sector: "Healthcare", changePercent: 0.22, relativeStrength: 0.98, volume: "Average" },
    { sector: "Financials", changePercent: 0.18, relativeStrength: 0.95, volume: "Average" },
    { sector: "Energy", changePercent: 0.67, relativeStrength: 1.05, volume: "Above avg" },
    { sector: "Industrials", changePercent: -0.12, relativeStrength: 0.88, volume: "Below avg" },
    { sector: "Consumer Staples", changePercent: 0.08, relativeStrength: 0.92, volume: "Average" },
    { sector: "Materials", changePercent: -0.25, relativeStrength: 0.85, volume: "Below avg" },
    { sector: "Real Estate", changePercent: -0.72, relativeStrength: 0.78, volume: "Below avg" },
    { sector: "Utilities", changePercent: 0.95, relativeStrength: 1.08, volume: "Average" },
    { sector: "Communication", changePercent: 0.31, relativeStrength: 1.02, volume: "Average" },
    { sector: "Consumer Disc.", changePercent: -0.45, relativeStrength: 0.82, volume: "Above avg" },
  ],
  breadth: { advancers: 2847, decliners: 2153, unchanged: 412 },
  relativeStrengthLeaders: ["NVDA", "AVGO", "SMCI", "XLE", "XLU"],
  relativeStrengthLaggards: ["XRT", "IWM laggards", "Regional banks", "Homebuilders"],
  vix: 14.82,
  treasuryYields: [
    { symbol: "2Y", yield: 4.62, change: -0.02 },
    { symbol: "5Y", yield: 4.15, change: -0.01 },
    { symbol: "10Y", yield: 4.28, change: -0.03 },
    { symbol: "30Y", yield: 4.45, change: -0.02 },
  ],
  dxy: mockGlobalDashboard.quotes.find((q) => q.symbol === "DXY")!,
  commodities: mockGlobalDashboard.quotes.filter((q) => ["GLD", "WTI"].includes(q.symbol)),
  rotation: "Growth to Value pause; AI infrastructure leading within growth. Defensive sectors gaining relative strength on growth scare crosscurrents.",
  earningsMovers: [
    { ticker: "ORCL", move: 4.2, reason: "Cloud AI revenue beat" },
    { ticker: "FDX", move: -3.8, reason: "Guidance cut on freight weakness" },
    { ticker: "CRM", move: 2.1, reason: "Agentforce adoption metrics" },
  ],
  analysis: {
    primaryDriver: "Macro-driven",
    signalQuality: "Medium",
    invalidation: "Strong payroll surprise or hawkish FOMC would invalidate soft-landing rotation thesis.",
    summary: "Market moves reflect mixed macro signals with selective AI-driven earnings strength. Breadth improving but leadership remains concentrated.",
  },
  lastUpdated: MOCK_TS,
  isMock: true,
};

export const mockAISector: AISectorData = {
  stocks: [
    { ticker: "NVDA", name: "NVIDIA", price: 128.45, dailyMove: 2.34, relativeStrengthVsNasdaq: 1.45, catalyst: "Datacenter demand update", earningsReadThrough: "Beat-and-raise pattern expected", narrativeStrength: 88, valuationSensitivity: "High — multiple expansion tied to capex cycle", riskLevel: "Medium", upcomingCatalyst: "Q2 earnings Aug 2026", signalVsNoise: "High", theme: "Semiconductors" },
    { ticker: "AMD", name: "AMD", price: 162.30, dailyMove: 1.12, relativeStrengthVsNasdaq: 1.08, catalyst: "MI300 ramp", earningsReadThrough: "Data center share gains", narrativeStrength: 72, valuationSensitivity: "Medium", riskLevel: "Medium", upcomingCatalyst: "Product launch event", signalVsNoise: "High", theme: "Semiconductors" },
    { ticker: "MSFT", name: "Microsoft", price: 445.20, dailyMove: 0.45, relativeStrengthVsNasdaq: 0.98, catalyst: "Azure AI growth", earningsReadThrough: "Copilot monetization tracking", narrativeStrength: 85, valuationSensitivity: "Medium", riskLevel: "Low", upcomingCatalyst: "Build conference", signalVsNoise: "High", theme: "Enterprise AI" },
    { ticker: "GOOGL", name: "Alphabet", price: 178.65, dailyMove: -0.32, relativeStrengthVsNasdaq: 0.92, catalyst: "Gemini integration", earningsReadThrough: "Search AI cannibalization debate", narrativeStrength: 78, valuationSensitivity: "Medium", riskLevel: "Medium", upcomingCatalyst: "I/O follow-through", signalVsNoise: "Medium", theme: "LLM Platforms" },
    { ticker: "META", name: "Meta", price: 512.80, dailyMove: 0.78, relativeStrengthVsNasdaq: 1.02, catalyst: "Llama open-source momentum", earningsReadThrough: "Ad revenue + AI infra spend", narrativeStrength: 80, valuationSensitivity: "Medium", riskLevel: "Low", upcomingCatalyst: "Connect event", signalVsNoise: "High", theme: "LLM Platforms" },
    { ticker: "AMZN", name: "Amazon", price: 192.45, dailyMove: 0.55, relativeStrengthVsNasdaq: 0.95, catalyst: "AWS AI services", earningsReadThrough: "Capex intensity rising", narrativeStrength: 76, valuationSensitivity: "Medium", riskLevel: "Low", upcomingCatalyst: "Prime Day metrics", signalVsNoise: "Medium", theme: "Cloud CapEx" },
    { ticker: "AVGO", name: "Broadcom", price: 168.90, dailyMove: 1.65, relativeStrengthVsNasdaq: 1.15, catalyst: "Custom AI chip demand", earningsReadThrough: "VMware integration on track", narrativeStrength: 74, valuationSensitivity: "Medium", riskLevel: "Medium", upcomingCatalyst: "Earnings", signalVsNoise: "High", theme: "AI Infrastructure" },
    { ticker: "TSM", name: "TSMC", price: 178.25, dailyMove: 0.92, relativeStrengthVsNasdaq: 1.05, catalyst: "Advanced node capacity", earningsReadThrough: "CoWoS bottleneck easing", narrativeStrength: 82, valuationSensitivity: "Medium", riskLevel: "Medium", upcomingCatalyst: "CapEx guidance", signalVsNoise: "High", theme: "Semiconductors" },
    { ticker: "PLTR", name: "Palantir", price: 24.85, dailyMove: -1.20, relativeStrengthVsNasdaq: 0.78, catalyst: "AIP adoption metrics", earningsReadThrough: "Government + commercial mix", narrativeStrength: 65, valuationSensitivity: "High", riskLevel: "High", upcomingCatalyst: "Demo day", signalVsNoise: "Medium", theme: "Enterprise AI" },
    { ticker: "ARM", name: "ARM Holdings", price: 142.60, dailyMove: 0.38, relativeStrengthVsNasdaq: 0.88, catalyst: "Royalty model expansion", earningsReadThrough: "Mobile + datacenter mix", narrativeStrength: 70, valuationSensitivity: "High", riskLevel: "Medium", upcomingCatalyst: "Earnings", signalVsNoise: "Medium", theme: "Edge AI" },
    { ticker: "SMCI", name: "Super Micro", price: 892.30, dailyMove: 3.45, relativeStrengthVsNasdaq: 1.52, catalyst: "AI server demand", earningsReadThrough: "Margin pressure watch", narrativeStrength: 68, valuationSensitivity: "High", riskLevel: "High", upcomingCatalyst: "Earnings", signalVsNoise: "Low", theme: "Data Centers" },
    { ticker: "TSLA", name: "Tesla", price: 245.80, dailyMove: -0.85, relativeStrengthVsNasdaq: 0.72, catalyst: "FSD progress", earningsReadThrough: "Energy storage growth", narrativeStrength: 55, valuationSensitivity: "High", riskLevel: "High", upcomingCatalyst: "Robotaxi event", signalVsNoise: "Low", theme: "Autonomous Driving" },
  ],
  themes: [
    { name: "Semiconductors", strength: 85, note: "Leading AI cycle beneficiary" },
    { name: "AI Infrastructure", strength: 82, note: "Datacenter buildout continues" },
    { name: "Data Centers", strength: 80, note: "Power and cooling bottlenecks easing" },
    { name: "Cloud CapEx", strength: 78, note: "Hyperscaler budgets elevated" },
    { name: "Enterprise AI", strength: 65, note: "Adoption lagging infrastructure" },
    { name: "AI Agents", strength: 72, note: "Emerging monetization narrative" },
    { name: "LLM Platforms", strength: 76, note: "Open vs closed model competition" },
    { name: "Robotics", strength: 58, note: "Early commercial deployment phase" },
    { name: "Autonomous Driving", strength: 52, note: "Regulatory and tech milestones pending" },
    { name: "Defense AI", strength: 61, note: "Government contract pipeline expanding" },
    { name: "AI Regulation", strength: 45, note: "EU AI Act implementation" },
    { name: "AI Energy Demand", strength: 70, note: "Power infrastructure bottleneck" },
    { name: "Edge AI", strength: 63, note: "On-device inference adoption" },
  ],
  executiveSummary: {
    sectorLeadership: "Semiconductors and AI infrastructure leading; enterprise AI adoption narrative building but monetization lags capex.",
    capexTrends: "Hyperscaler AI capex up 25-30% YoY; sustainability depends on ROI demonstration in H2.",
    semiDemand: "Advanced node and HBM demand strong; supply easing but still constrained on leading edge.",
    cloudSpending: "Azure and AWS AI services growing faster than overall cloud; margin impact mixed.",
    earningsRevisions: "NVDA, MSFT, AVGO revisions positive; PLTR and SMCI more volatile.",
    valuationRisk: "Multiple expansion concentrated in mega-cap AI names; mid-cap AI facing compression risk.",
    emergingNarratives: ["AI agents as enterprise workflow", "Edge AI on-device inference", "AI power/grid infrastructure"],
    supplyChainRisks: ["CoWoS packaging capacity", "HBM supply allocation", "Geopolitical chip export controls"],
  },
  lastUpdated: MOCK_TS,
  isMock: true,
};

export const mockMacro: MacroData = {
  metrics: [
    { id: "cpi", name: "CPI (YoY)", latest: "3.1%", previous: "3.2%", trend: "Falling", consensus: "3.1%", interpretation: "Disinflation continuing; shelter remains key watch", policyImplication: "Supports patient Fed stance", assetImpact: "Duration-positive; USD-neutral", riskLevel: "Medium", nextRelease: "Jul 11, 2026" },
    { id: "core-cpi", name: "Core CPI (MoM)", latest: "0.2%", previous: "0.3%", trend: "Falling", consensus: "0.3%", interpretation: "Services moderation encouraging", policyImplication: "Reduces urgency for hikes", assetImpact: "Equities supportive", riskLevel: "Low", nextRelease: "Jul 11, 2026" },
    { id: "pce", name: "PCE (YoY)", latest: "2.6%", previous: "2.7%", trend: "Falling", consensus: "2.5%", interpretation: "Fed preferred gauge trending toward target", policyImplication: "Validates current rate path", assetImpact: "Risk assets supportive", riskLevel: "Low", nextRelease: "Jun 28, 2026" },
    { id: "core-pce", name: "Core PCE (YoY)", latest: "2.8%", previous: "2.9%", trend: "Falling", consensus: "2.7%", interpretation: "Core services disinflation progressing", policyImplication: "Supports cut path if sustained", assetImpact: "Duration-positive", riskLevel: "Low", nextRelease: "Jun 28, 2026" },
    { id: "fed-funds", name: "Federal Funds Rate", latest: "5.25-5.50%", previous: "5.25-5.50%", trend: "Stable", consensus: "Hold", interpretation: "Market pricing 2 cuts by year-end", policyImplication: "Data-dependent pause", assetImpact: "Neutral near-term", riskLevel: "Medium", nextRelease: "Jun 18, 2026 (FOMC)" },
    { id: "fed-prob", name: "Fed Cut Probability (Dec)", latest: "68% (placeholder)", previous: "62%", trend: "Rising", consensus: "—", interpretation: "Markets pricing two cuts; FOMC communication key", policyImplication: "Dovish surprise risk on hold with hawkish dots", assetImpact: "Front-end yields sensitive", riskLevel: "Medium", nextRelease: "Live (CME FedWatch)" },
    { id: "unemployment", name: "Unemployment Rate", latest: "4.0%", previous: "3.9%", trend: "Rising", consensus: "4.0%", interpretation: "Gradual labor market cooling", policyImplication: "Supports dovish pivot narrative", assetImpact: "Mixed — growth vs policy", riskLevel: "Medium", nextRelease: "Jul 4, 2026" },
    { id: "nfp", name: "Nonfarm Payrolls", latest: "175K", previous: "242K", trend: "Falling", consensus: "180K", interpretation: "Moderating but not collapsing", policyImplication: "Goldilocks territory", assetImpact: "Equities supportive", riskLevel: "Low", nextRelease: "Jul 4, 2026" },
    { id: "claims", name: "Initial Jobless Claims", latest: "222K", previous: "218K", trend: "Rising", consensus: "220K", interpretation: "Slight uptick; trend still benign", policyImplication: "Monitor for inflection", assetImpact: "Limited", riskLevel: "Low", nextRelease: "Jun 13, 2026" },
    { id: "gdp", name: "GDP (QoQ Ann.)", latest: "2.8%", previous: "3.4%", trend: "Falling", consensus: "2.5%", interpretation: "Above-trend but decelerating", policyImplication: "No recession signal yet", assetImpact: "Supportive for earnings", riskLevel: "Low", nextRelease: "Jul 25, 2026" },
    { id: "ism-mfg", name: "ISM Manufacturing", latest: "48.7", previous: "49.2", trend: "Falling", consensus: "49.0", interpretation: "Contraction territory persists", policyImplication: "Industrial weakness ongoing", assetImpact: "Cyclicals pressured", riskLevel: "Medium", nextRelease: "Jul 1, 2026" },
    { id: "ism-svc", name: "ISM Services", latest: "51.2", previous: "53.1", trend: "Falling", consensus: "53.0", interpretation: "Deceleration raises growth scare risk", policyImplication: "Key Fed input", assetImpact: "Defensive rotation", riskLevel: "High", nextRelease: "Jul 3, 2026" },
    { id: "sentiment", name: "Consumer Sentiment", latest: "68.5", previous: "69.1", trend: "Falling", consensus: "69.0", interpretation: "Moderating but not collapsing", policyImplication: "Consumption resilience watch", assetImpact: "Consumer discretionary mixed", riskLevel: "Low", nextRelease: "Jun 28, 2026" },
    { id: "10y", name: "10Y Treasury Yield", latest: "4.28%", previous: "4.31%", trend: "Falling", consensus: "—", interpretation: "Disinflation + growth concern mix", policyImplication: "Financial conditions easing", assetImpact: "Duration assets benefit", riskLevel: "Medium", nextRelease: "Live" },
    { id: "2y", name: "2Y Treasury Yield", latest: "4.62%", previous: "4.64%", trend: "Falling", consensus: "—", interpretation: "Front-end tracking cut expectations", policyImplication: "Policy-sensitive barometer", assetImpact: "Rate-sensitive equities", riskLevel: "Medium", nextRelease: "Live" },
    { id: "curve", name: "Yield Curve (2s10s)", latest: "-34 bps", previous: "-33 bps", trend: "Stable", consensus: "—", interpretation: "Inversion persists; recession debate ongoing", policyImplication: "Curve steepening watch post-cuts", assetImpact: "Banks mixed; duration mixed", riskLevel: "Medium", nextRelease: "Live" },
    { id: "dxy", name: "DXY", latest: "104.28", previous: "104.60", trend: "Falling", consensus: "—", interpretation: "Dollar weakening on rate cut expectations", policyImplication: "EM and commodities benefit", assetImpact: "Risk-on for non-USD assets", riskLevel: "Low", nextRelease: "Live" },
    { id: "oil", name: "WTI Oil", latest: "$78.42", previous: "$77.19", trend: "Rising", consensus: "—", interpretation: "Geopolitical premium embedded", policyImplication: "Inflation tail risk if sustained", assetImpact: "Energy sector positive; inflation watch", riskLevel: "Medium", nextRelease: "Live" },
    { id: "gold", name: "Gold", latest: "$2,345.80", previous: "$2,354.25", trend: "Falling", consensus: "—", interpretation: "Real yield stabilization pausing rally", policyImplication: "Haven demand tied to geopolitics", assetImpact: "Inverse USD and real yield sensitivity", riskLevel: "Low", nextRelease: "Live" },
    { id: "credit-spreads", name: "Credit Spreads (HY OAS)", latest: "312 bps (placeholder)", previous: "318 bps", trend: "Falling", consensus: "—", interpretation: "Tightening spreads support risk appetite", policyImplication: "Financial conditions easing", assetImpact: "HY credit and cyclicals supported", riskLevel: "Low", nextRelease: "Live" },
    { id: "financial-conditions", name: "Financial Conditions Index", latest: "98.2 (placeholder)", previous: "99.1", trend: "Falling", consensus: "—", interpretation: "Easier conditions support risk assets", policyImplication: "Validates soft-landing narrative", assetImpact: "Broad risk-on supportive", riskLevel: "Low", nextRelease: "Weekly" },
  ],
  regimeSummary: {
    growth: "Moderating but above recession threshold; services deceleration is key watch.",
    inflation: "Disinflationary trend intact; shelter and wage growth remain sticky components.",
    liquidity: "Financial conditions easing; credit spreads stable; Fed balance sheet runoff continuing.",
    laborMarket: "Cooling gradually; unemployment ticking up from low base without sharp deterioration.",
    monetaryPolicy: "Patient hold with market pricing cuts; FOMC communication critical.",
    yieldEnvironment: "Curve steepening modestly; front-end falling faster on cut expectations.",
    dollarConditions: "Weakening bias supports global risk assets and commodities.",
    crossAssetImpact: "Supportive for equities and crypto; gold mixed on real yield dynamics.",
  },
  lastUpdated: MOCK_TS,
  isMock: true,
};

export const mockCalendar: CalendarEvent[] = [
  { id: "cal-1", title: "FOMC Rate Decision", category: "FOMC", date: "2026-06-18", time: "14:00 ET", importance: "Critical", previous: "5.25-5.50%", consensus: "Hold", higherScenario: "Hawkish hold or dot plot shift higher → USD strength, equity pressure", lowerScenario: "Dovish guidance → duration rally, risk-on", assetsAffected: ["SPX", "Treasuries", "DXY", "Gold", "BTC"], volatilityRisk: "High", positioning: "Market positioned for hold with dovish tilt; surprise hawkishness is key risk" },
  { id: "cal-2", title: "Core PCE Release", category: "PCE", date: "2026-06-28", time: "08:30 ET", importance: "High", previous: "2.6%", consensus: "2.5%", higherScenario: "Sticky inflation → rate cut delay, growth scare", lowerScenario: "Continued disinflation → cut acceleration", assetsAffected: ["Equities", "Treasuries", "USD"], volatilityRisk: "Medium", positioning: "Post-CPI positioning moderately dovish" },
  { id: "cal-3", title: "Nonfarm Payrolls", category: "NFP", date: "2026-07-04", time: "08:30 ET", importance: "High", previous: "175K", consensus: "170K", higherScenario: "Strong jobs → hawkish repricing", lowerScenario: "Weak jobs → recession fear vs cut hope", assetsAffected: ["SPX", "USD", "Cyclicals"], volatilityRisk: "High", positioning: "Balanced; growth scare narrative active" },
  { id: "cal-4", title: "NVDA Earnings", category: "Earnings", date: "2026-08-21", time: "After close", importance: "Critical", previous: "Beat", consensus: "Beat", higherScenario: "Massive beat + raise → AI complex rally", lowerScenario: "Guidance miss → AI de-rating cascade", assetsAffected: ["NVDA", "SMCI", "AMD", "AVGO", "SOXX"], volatilityRisk: "High", positioning: "Elevated expectations; asymmetric downside" },
  { id: "cal-5", title: "Initial Jobless Claims", category: "Claims", date: "2026-06-13", time: "08:30 ET", importance: "Medium", previous: "222K", consensus: "220K", higherScenario: "Claims spike → recession fear", lowerScenario: "Claims fall → labor strength", assetsAffected: ["SPX", "Cyclicals"], volatilityRisk: "Low", positioning: "Low attention unless surprise" },
  { id: "cal-6", title: "BTC ETF Decision Deadline", category: "Crypto Regulation", date: "2026-06-25", time: "TBD", importance: "High", previous: "Approved", consensus: "Extension possible", higherScenario: "New product approval → inflow catalyst", lowerScenario: "Delay → sentiment hit", assetsAffected: ["BTC", "ETH", "Crypto ETFs"], volatilityRisk: "Medium", positioning: "Institutional interest elevated" },
];

export const mockCrypto: CryptoDashboardData = {
  assets: [
    { symbol: "BTC", name: "Bitcoin", price: 67245, change24h: 1.34, change7d: 4.2, marketCap: 1_320_000_000_000, volume24h: 28_000_000_000 },
    { symbol: "ETH", name: "Ethereum", price: 3542, change24h: 1.30, change7d: 3.8, marketCap: 426_000_000_000, volume24h: 12_000_000_000 },
    { symbol: "SOL", name: "Solana", price: 142.67, change24h: 1.55, change7d: 5.1, marketCap: 66_000_000_000, volume24h: 2_800_000_000 },
    { symbol: "BNB", name: "BNB", price: 612.45, change24h: 0.45, change7d: 1.2, marketCap: 89_000_000_000, volume24h: 1_200_000_000 },
    { symbol: "XRP", name: "XRP", price: 0.52, change24h: -0.32, change7d: -1.5, marketCap: 29_000_000_000, volume24h: 980_000_000 },
    { symbol: "DOGE", name: "Dogecoin", price: 0.158, change24h: 2.1, change7d: 8.4, marketCap: 23_000_000_000, volume24h: 1_500_000_000 },
    { symbol: "ADA", name: "Cardano", price: 0.45, change24h: 0.8, change7d: 2.1, marketCap: 16_000_000_000, volume24h: 320_000_000 },
    { symbol: "AVAX", name: "Avalanche", price: 28.45, change24h: 1.2, change7d: 3.5, marketCap: 11_500_000_000, volume24h: 450_000_000 },
    { symbol: "LINK", name: "Chainlink", price: 14.82, change24h: 0.95, change7d: 2.8, marketCap: 9_200_000_000, volume24h: 380_000_000 },
    { symbol: "TON", name: "Toncoin", price: 6.85, change24h: -0.45, change7d: -2.1, marketCap: 17_000_000_000, volume24h: 210_000_000 },
  ],
  totalMarketCap: 2_450_000_000_000,
  btcDominance: 53.8,
  ethDominance: 17.4,
  stablecoinMarketCap: 162_000_000_000,
  stablecoinFlows: "Net inflows +$1.2B (7d); USDT dominance stable",
  defiTvl: 98_500_000_000,
  dexVolume: 4_200_000_000,
  exchangeFlowPlaceholder: "Exchange net outflows -12K BTC (7d)",
  fearGreedPlaceholder: 62,
  liquidationsPlaceholder: "$142M (24h) — predominantly longs",
  marketRegime: "BTC-Led Risk-On",
  altcoinRiskAppetite: "Moderate — selective rotation into SOL ecosystem",
  sectorRotation: "Meme → AI tokens → DeFi blue chips",
  executiveSummary: "Crypto markets in BTC-led risk-on regime with ETF inflow reversal supporting institutional narrative. Altcoin appetite moderate with liquidity concentrating in top assets. Stablecoin supply expanding modestly.",
  whyCryptoMoved: "ETF inflow reversal, softer dollar, and risk appetite improvement drove BTC leadership. SOL ecosystem benefited from network activity growth.",
  keyRisks: ["Regulatory overhang on stablecoins", "BTC dominance rise suppressing alt beta", "Macro surprise hawkish pivot", "Exchange concentration risk"],
  whatToWatch: ["ETF flow persistence", "BTC dominance trend", "Stablecoin supply changes", "SOL network metrics", "Regulatory deadlines"],
  regulatoryDevelopments: ["EU MiCA stablecoin vote", "US spot ETH ETF review timeline", "SEC enforcement actions on DeFi protocols"],
  institutionalDevelopments: ["BTC ETF net inflows $420M daily", "MicroStrategy additional purchase", "BlackRock IBIT AUM milestone"],
  liquidityConditions: "Stablecoin supply expanding; DEX depth improving on major pairs; CEX order book depth stable.",
  protocolRisks: ["Bridge exploit risk on cross-chain protocols", "Token unlock schedules for major alts"],
  lastUpdated: MOCK_TS,
  isMock: true,
};

export const mockAlerts: Alert[] = [
  { id: "alert-1", type: "crypto", condition: "BTC 24h move > 1%", triggeredAt: "2026-06-11T08:00:00Z", explanation: "Bitcoin up 1.34% on ETF inflow reversal", whyItMatters: "Institutional flow shift may signal regime change in crypto risk appetite", assetsAffected: ["BTC", "ETH", "SOL"], secondOrderEffects: "Alt rotation typically follows BTC leadership with 1-2 week lag", riskLevel: "Medium", relatedWatchlist: "BTC", isActive: true },
  { id: "alert-2", type: "macro", condition: "Core CPI below consensus", triggeredAt: "2026-06-10T13:30:00Z", explanation: "Core CPI 0.2% vs 0.3% expected", whyItMatters: "Reinforces disinflation narrative and supports rate cut expectations", assetsAffected: ["Treasuries", "SPX", "Gold"], secondOrderEffects: "Dollar weakness may accelerate if confirmed by PCE", riskLevel: "Low", isActive: true },
  { id: "alert-3", type: "equity", condition: "NVDA relative strength change", triggeredAt: "2026-06-10T20:15:00Z", explanation: "NVDA outperforming Nasdaq by 1.45x", whyItMatters: "AI infrastructure leadership reinforcing sector rotation thesis", assetsAffected: ["NVDA", "AMD", "SMCI"], secondOrderEffects: "Capex cycle peak risk if guidance disappoints", riskLevel: "Medium", relatedThesis: "AI Infrastructure Cycle", isActive: true },
];

export function getMockCoinDeepDive(symbol: string): CoinDeepDiveData {
  const asset = mockCrypto.assets.find((a) => a.symbol === symbol.toUpperCase()) ?? mockCrypto.assets[0];
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return d.toISOString().split("T")[0];
  });
  const basePrice = asset.price;
  return {
    symbol: asset.symbol,
    name: asset.name,
    price: asset.price,
    change24h: asset.change24h,
    priceChart: days.map((date, i) => ({ date, price: basePrice * (0.92 + (i / 30) * 0.12 + Math.sin(i) * 0.02) })),
    marketCapChart: days.map((date, i) => ({ date, marketCap: asset.marketCap * (0.92 + (i / 30) * 0.12) })),
    volumeChart: days.map((date, i) => ({ date, volume: asset.volume24h * (0.7 + Math.random() * 0.6) })),
    liquidityTrend: "Improving — DEX depth up 8% (7d)",
    fdvVsCirculating: { fdv: asset.marketCap * 1.05, circulating: asset.marketCap, ratio: 1.05 },
    tokenomics: { totalSupply: "21M", circulating: "19.8M", maxSupply: "21M", inflation: "0.8% annual (post-halving)" },
    tokenUnlockPlaceholder: "No major unlocks scheduled (30d)",
    holderConcentrationPlaceholder: "Top 10 wallets: 12.4% of supply",
    dexLiquidity: "$842M across major pairs",
    cexListings: ["Binance", "Coinbase", "Kraken", "OKX"],
    contractRisk: "Native L1 — no contract risk",
    whaleMovementPlaceholder: "Net accumulation +2,400 BTC (7d)",
    exchangeFlowsPlaceholder: "Net outflows -12K BTC (7d)",
    socialSentimentPlaceholder: "Neutral-Bullish (62/100)",
    narrativeStrength: 75,
    recentCatalysts: ["ETF inflow reversal", "Institutional accumulation", "Halving supply dynamics"],
    thesisNotes: "Digital store of value with institutional adoption tailwind",
    invalidatingConditions: ["Sustained ETF outflows", "Regulatory ban", "Macro risk-off cascade"],
    riskDashboard: [
      { id: "cd-r1", title: "Concentration Risk", description: "ETF flows driving short-term price action", level: "Medium", assets: [asset.symbol], category: "Flow" },
      { id: "cd-r2", title: "Macro Sensitivity", description: "Correlates with risk assets in stress scenarios", level: "Medium", assets: [asset.symbol], category: "Macro" },
    ],
    whatToWatch: ["ETF flow persistence", "Hash rate trend", "Miner selling pressure", "Macro catalysts"],
    isMock: true,
  };
}

export const mockEquityWatchlistDefaults = [
  { id: "eq-1", ticker: "NVDA", company: "NVIDIA Corporation", sector: "Technology", marketCap: "$3.1T", notes: "AI infrastructure leader", thesis: "Datacenter GPU demand sustains through H2 capex cycle", riskLevel: "Medium" as const, catalystWatch: "Q2 earnings, hyperscaler capex guides", valuationNotes: "Premium multiple justified by growth but capex peak risk", invalidatingConditions: "Capex cuts from top 3 hyperscalers" },
  { id: "eq-2", ticker: "AAPL", company: "Apple Inc.", sector: "Technology", marketCap: "$3.4T", notes: "Consumer tech + services", thesis: "Services growth offsets hardware cyclicality; AI integration catalyst", riskLevel: "Low" as const, catalystWatch: "WWDC AI features, China demand", valuationNotes: "Fair value range; limited multiple expansion", invalidatingConditions: "China revenue decline >10% YoY" },
];

export const mockCryptoWatchlistDefaults = [
  { id: "cr-1", coinName: "Bitcoin", ticker: "BTC", chain: "Bitcoin", contractAddress: "Native", coingeckoId: "bitcoin", coinmarketcapId: "1", dexPairAddress: "N/A", narrativeCategory: "Store of Value", notes: "Core allocation", thesis: "Institutional adoption via ETFs creates structural demand", entryNotes: "Accumulate on macro-driven drawdowns", exitNotes: "Reassess on regulatory ban or ETF outflow trend", riskLevel: "Medium" as const, targetMarketCapNotes: "Cycle target based on halving dynamics", invalidatingConditions: "Sustained ETF outflows + dominance collapse" },
  { id: "cr-2", coinName: "Solana", ticker: "SOL", chain: "Solana", contractAddress: "Native", coingeckoId: "solana", coinmarketcapId: "5", dexPairAddress: "N/A", narrativeCategory: "L1 / DeFi", notes: "High throughput L1", thesis: "Network activity growth + ecosystem expansion", entryNotes: "Watch network uptime and TVL trends", exitNotes: "Outage frequency or TVL collapse", riskLevel: "High" as const, targetMarketCapNotes: "Relative to ETH based on activity metrics", invalidatingConditions: "Major network outage + TVL exodus" },
];

export const mockThesesDefaults = [
  { id: "th-1", asset: "NVDA", assetType: "equity" as const, coreThesis: "AI infrastructure capex cycle has 12-18 months of visibility", narrative: "Datacenter GPU demand driven by hyperscaler and enterprise AI adoption", majorCatalysts: ["Q2 earnings", "Blackwell ramp", "Hyperscaler capex guides"], marketPricingIn: "Sustained 40%+ revenue growth and margin expansion", upsideRepricing: ["Enterprise AI adoption acceleration", "Sovereign AI demand"], keyRisks: ["Capex cycle peak", "Competition from custom chips", "Export controls"], invalidatingConditions: ["Two consecutive guide-downs", "Hyperscaler capex cuts"], dataToChangeView: ["Enterprise AI ROI metrics", "Competitive share loss data"], expectedTimeframe: "6-12 months", driver: "Fundamental" as const, overvaluationConditions: "Multiple >50x forward with decelerating growth", undervaluationConditions: "Growth re-acceleration with multiple compression", status: "Active" as const },
];

export const mockQuizQuestions = [
  { id: "q1", question: "Core CPI prints 0.2% vs 0.3% consensus while ISM Services falls to 51.2. What is the most likely cross-asset read-through?", choices: [{ key: "A" as const, text: "Immediate aggressive Fed rate cuts with USD surge" }, { key: "B" as const, text: "Mixed signals: disinflation supports duration while growth scare pressures cyclicals" }, { key: "C" as const, text: "Unambiguous risk-off across all assets" }, { key: "D" as const, text: "Gold crash on real yield spike" }], correctKey: "B" as const, explanation: "Below-consensus CPI is disinflationary (duration-positive) while weak ISM Services raises growth concerns (cyclical-negative). This creates rotation, not uniform direction.", whyOthersWrong: { A: "Fed unlikely to cut aggressively on one CPI print with mixed labor data", C: "Disinflationary CPI partially offsets growth scare", D: "Disinflation typically supports gold unless real yields spike" }, concept: "Cross-Asset Analysis", difficulty: "Advanced" as const, topic: "Macro" },
  { id: "q2", question: "BTC dominance rises from 50% to 54% while total crypto market cap is flat. What does this most likely indicate?", choices: [{ key: "A" as const, text: "Alt season beginning" }, { key: "B" as const, text: "Capital concentrating in BTC with alt underperformance" }, { key: "C" as const, text: "Stablecoin supply collapse" }, { key: "D" as const, text: "DeFi TVL surge" }], correctKey: "B" as const, explanation: "Rising dominance with flat total market cap means BTC is gaining share while alts lose relative value — capital concentration, not broad rally.", whyOthersWrong: { A: "Alt season requires falling dominance", C: "Not directly indicated by dominance alone", D: "TVL surge would typically lift alt valuations" }, concept: "Bitcoin Dominance", difficulty: "Intermediate" as const, topic: "Crypto" },
  { id: "q3", question: "A token has $500M circulating market cap and $3B FDV with 15% of supply unlocking in 60 days. What is the primary analytical concern?", choices: [{ key: "A" as const, text: "The token is undervalued on circulating cap" }, { key: "B" as const, text: "Significant supply overhang from upcoming unlock may compress price" }, { key: "C" as const, text: "FDV is irrelevant for analysis" }, { key: "D" as const, text: "Unlock events always pump price" }], correctKey: "B" as const, explanation: "6x FDV/circulating ratio with near-term 15% unlock creates substantial sell pressure risk as new supply enters market.", whyOthersWrong: { A: "Circulating cap alone ignores dilution", C: "FDV is critical for unlock analysis", D: "Unlocks typically create sell pressure" }, concept: "FDV vs Circulating Market Cap", difficulty: "Advanced" as const, topic: "Crypto" },
  { id: "q4", question: "NVDA RS vs Nasdaq reaches 1.45 while VIX is at 15 and credit spreads are tight. What market regime does this suggest?", choices: [{ key: "A" as const, text: "Broad risk-off" }, { key: "B" as const, text: "Rotation with selective AI leadership in moderate risk appetite" }, { key: "C" as const, text: "Full market crash imminent" }, { key: "D" as const, text: "Defensive sector leadership" }], correctKey: "B" as const, explanation: "Low VIX and tight spreads indicate moderate risk appetite. NVDA RS leadership shows selective rotation into AI, not broad beta or defensive positioning.", whyOthersWrong: { A: "Low VIX contradicts risk-off", C: "No crash signals present", D: "AI leadership contradicts defensive rotation" }, concept: "Sector Rotation", difficulty: "Expert" as const, topic: "Equities" },
  { id: "q5", question: "Stablecoin market cap increases $3B in two weeks while BTC trades flat. What is the most reasonable interpretation?", choices: [{ key: "A" as const, text: "Capital entering crypto ecosystem; potential buying pressure building" }, { key: "B" as const, text: "Definitive signal to exit all crypto" }, { key: "C" as const, text: "Stablecoin expansion is always bearish" }, { key: "D" as const, text: "No relationship between stablecoins and crypto prices" }], correctKey: "A" as const, explanation: "Stablecoin supply expansion represents dry powder entering the crypto ecosystem. While not immediately deployable, it historically precedes rallies.", whyOthersWrong: { B: "Expansion is typically bullish, not bearish", C: "Opposite of typical interpretation", D: "Well-documented correlation exists" }, concept: "Stablecoin Liquidity", difficulty: "Intermediate" as const, topic: "Crypto" },
];
