// Market regime & bias types
export type MarketRegime = "Risk-On" | "Risk-Off" | "Neutral" | "Volatile" | "Rotation" | "Liquidity-Driven";
export type MacroBias = "Dovish" | "Hawkish" | "Inflationary" | "Disinflationary" | "Growth Scare" | "Soft Landing" | "Recession Risk";
export type TapeBias = "Bullish" | "Bearish" | "Mixed";
export type CryptoTape = "BTC-Led" | "ETH-Led" | "SOL-Led" | "Alt Rotation" | "Risk-Off" | "Weak Liquidity";
export type Sentiment = "Bullish" | "Bearish" | "Neutral";
export type ConfidenceLevel = "Low" | "Medium" | "High";
export type SignalQuality = "Low" | "Medium" | "High";
export type RiskLevel = "Low" | "Medium" | "High" | "Critical";
export type Trend = "Rising" | "Falling" | "Stable" | "Volatile";
export type ThesisStatus = "Active" | "Strengthening" | "Weakening" | "Invalidated" | "Under Review";
export type ThesisDriver = "Momentum" | "Fundamental" | "Macro" | "Liquidity" | "Narrative";
export type MoveDriver = "Macro-driven" | "Earnings-driven" | "Liquidity-driven" | "Technical" | "Momentum-driven" | "Narrative-driven";
export type QuizDifficulty = "Intermediate" | "Advanced" | "Expert";
export type QuizType = "daily" | "missed" | "concept";

export interface PriceQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  source: string;
  timestamp: string;
  isMock: boolean;
}

export interface MarketMovingEvent {
  id: string;
  headline: string;
  source: string;
  publishedAt: string;
  assetClasses: string[];
  summary: string;
  sentiment: Sentiment;
  confidence: ConfidenceLevel;
  narrativeStrength: number;
  secondOrderEffects: string;
  keyRisk: string;
  relatedConcept: string;
}

export interface GlobalDashboardData {
  regime: MarketRegime;
  macroBias: MacroBias;
  equityTape: TapeBias;
  cryptoTape: CryptoTape;
  quotes: PriceQuote[];
  executiveSummary: string;
  topEvents: MarketMovingEvent[];
  whyMarketsMoved: string;
  crossAssetReadThrough: string;
  keyRisks: string[];
  whatToWatch: string[];
  upcomingCatalysts: string[];
  sectorLeadership: { sector: string; performance: number; note: string }[];
  riskSignals: RiskSignal[];
  lastUpdated: string;
  isMock: boolean;
}

export interface RiskSignal {
  id: string;
  title: string;
  description: string;
  level: RiskLevel;
  assets: string[];
  category: string;
}

export interface SectorPerformance {
  sector: string;
  changePercent: number;
  relativeStrength: number;
  volume: string;
}

export interface MarketsData {
  indexes: PriceQuote[];
  sectors: SectorPerformance[];
  breadth: { advancers: number; decliners: number; unchanged: number };
  relativeStrengthLeaders: string[];
  relativeStrengthLaggards: string[];
  vix: number;
  treasuryYields: { symbol: string; yield: number; change: number }[];
  dxy: PriceQuote;
  commodities: PriceQuote[];
  rotation: string;
  earningsMovers: { ticker: string; move: number; reason: string }[];
  analysis: {
    primaryDriver: MoveDriver;
    signalQuality: SignalQuality;
    invalidation: string;
    summary: string;
  };
  lastUpdated: string;
  isMock: boolean;
}

export interface AIStock {
  ticker: string;
  name: string;
  price: number;
  dailyMove: number;
  relativeStrengthVsNasdaq: number;
  catalyst: string;
  earningsReadThrough: string;
  narrativeStrength: number;
  valuationSensitivity: string;
  riskLevel: RiskLevel;
  upcomingCatalyst: string;
  signalVsNoise: SignalQuality;
  theme: string;
}

export interface AISectorData {
  stocks: AIStock[];
  themes: { name: string; strength: number; note: string }[];
  executiveSummary: {
    sectorLeadership: string;
    capexTrends: string;
    semiDemand: string;
    cloudSpending: string;
    earningsRevisions: string;
    valuationRisk: string;
    emergingNarratives: string[];
    supplyChainRisks: string[];
  };
  lastUpdated: string;
  isMock: boolean;
}

export interface MacroMetric {
  id: string;
  name: string;
  latest: string;
  previous: string;
  trend: Trend;
  consensus: string;
  interpretation: string;
  policyImplication: string;
  assetImpact: string;
  riskLevel: RiskLevel;
  nextRelease: string;
}

export interface MacroData {
  metrics: MacroMetric[];
  regimeSummary: {
    growth: string;
    inflation: string;
    liquidity: string;
    laborMarket: string;
    monetaryPolicy: string;
    yieldEnvironment: string;
    dollarConditions: string;
    crossAssetImpact: string;
  };
  lastUpdated: string;
  isMock: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  importance: "Low" | "Medium" | "High" | "Critical";
  previous: string;
  consensus: string;
  higherScenario: string;
  lowerScenario: string;
  assetsAffected: string[];
  volatilityRisk: RiskLevel;
  positioning: string;
  postEventResult?: string;
}

export interface CryptoAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  change7d: number;
  marketCap: number;
  volume24h: number;
}

export interface CryptoDashboardData {
  assets: CryptoAsset[];
  totalMarketCap: number;
  btcDominance: number;
  ethDominance: number;
  stablecoinMarketCap: number;
  stablecoinFlows: string;
  defiTvl: number;
  dexVolume: number;
  exchangeFlowPlaceholder: string;
  fearGreedPlaceholder: number;
  liquidationsPlaceholder: string;
  marketRegime: string;
  altcoinRiskAppetite: string;
  sectorRotation: string;
  executiveSummary: string;
  whyCryptoMoved: string;
  keyRisks: string[];
  whatToWatch: string[];
  regulatoryDevelopments: string[];
  institutionalDevelopments: string[];
  liquidityConditions: string;
  protocolRisks: string[];
  lastUpdated: string;
  isMock: boolean;
}

export interface EquityWatchlistItem {
  id: string;
  ticker: string;
  company: string;
  sector: string;
  marketCap: string;
  notes: string;
  thesis: string;
  riskLevel: RiskLevel;
  catalystWatch: string;
  valuationNotes: string;
  invalidatingConditions: string;
  // Live data (mock)
  price?: number;
  dailyMove?: number;
  weeklyMove?: number;
  relativeStrength?: number;
  volume?: string;
  latestNews?: string;
  upcomingEarnings?: string;
  latestCatalyst?: string;
  read?: Sentiment;
  riskSignals?: string[];
  thesisStatus?: ThesisStatus;
  whatToWatch?: string;
}

export interface CryptoWatchlistItem {
  id: string;
  coinName: string;
  ticker: string;
  chain: string;
  contractAddress: string;
  coingeckoId: string;
  coinmarketcapId: string;
  dexPairAddress: string;
  narrativeCategory: string;
  notes: string;
  thesis: string;
  entryNotes: string;
  exitNotes: string;
  riskLevel: RiskLevel;
  targetMarketCapNotes: string;
  invalidatingConditions: string;
  // Live data (mock)
  price?: number;
  change24h?: number;
  change7d?: number;
  change30d?: number;
  marketCap?: number;
  fdv?: number;
  circulatingSupply?: string;
  totalSupply?: string;
  volume24h?: number;
  liquidity?: string;
  volumeToLiquidity?: number;
  exchangeListings?: string[];
  latestCatalyst?: string;
  narrativeStrength?: number;
  read?: Sentiment;
  signalVsNoise?: SignalQuality;
  keyRisk?: string;
}

export interface Thesis {
  id: string;
  asset: string;
  assetType: "equity" | "crypto";
  coreThesis: string;
  narrative: string;
  majorCatalysts: string[];
  marketPricingIn: string;
  upsideRepricing: string[];
  keyRisks: string[];
  invalidatingConditions: string[];
  dataToChangeView: string[];
  expectedTimeframe: string;
  driver: ThesisDriver;
  overvaluationConditions: string;
  undervaluationConditions: string;
  status: ThesisStatus;
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  publishedAt: string;
  category: string;
  summary: string;
  assetsAffected: string[];
  marketImpact: string;
  sentiment: Sentiment;
  confidence: ConfidenceLevel;
  narrativeStrength: number;
  secondOrderEffects: string;
  signalVsNoise: SignalQuality;
  relatedWatchlist: string[];
  importanceScore: number;
}

export interface AlertRule {
  id: string;
  type: "equity" | "crypto" | "macro";
  name: string;
  conditionType: string;
  threshold: string;
  asset?: string;
  isEnabled: boolean;
  createdAt: string;
}

export interface Alert {
  id: string;
  type: "equity" | "crypto" | "macro";
  condition: string;
  triggeredAt: string;
  explanation: string;
  whyItMatters: string;
  assetsAffected: string[];
  secondOrderEffects: string;
  riskLevel: RiskLevel;
  relatedThesis?: string;
  relatedWatchlist?: string;
  isActive: boolean;
}

export interface SavedIntelligence {
  id: string;
  title: string;
  content: string;
  type: "briefing" | "news" | "macro" | "stock" | "crypto" | "thesis" | "concept" | "alert" | "note";
  tags: string[];
  folder: string;
  savedAt: string;
}

export interface MarketConcept {
  slug: string;
  title: string;
  category: string;
  definition: string;
  whyItMatters: string;
  howToInterpret: string;
  example: string;
  assetsAffected: string[];
  commonMistake: string;
  relatedIndicators: string[];
  signalStrength: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  choices: { key: "A" | "B" | "C" | "D"; text: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation: string;
  whyOthersWrong: Record<string, string>;
  concept: string;
  difficulty: QuizDifficulty;
  topic: string;
}

export interface QuizSet {
  id: string;
  quizDate: string;
  quizType: QuizType;
  questions: QuizQuestion[];
  createdAt: string;
}

export interface QuizResult {
  score: number;
  total: number;
  accuracy: number;
  strongestTopic: string;
  weakestTopic: string;
  missedConcepts: string[];
  questionsToReview: QuizQuestion[];
}

export interface CoinDeepDiveData {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  priceChart: { date: string; price: number }[];
  marketCapChart: { date: string; marketCap: number }[];
  volumeChart: { date: string; volume: number }[];
  liquidityTrend: string;
  fdvVsCirculating: { fdv: number; circulating: number; ratio: number };
  tokenomics: { totalSupply: string; circulating: string; maxSupply: string; inflation: string };
  tokenUnlockPlaceholder: string;
  holderConcentrationPlaceholder: string;
  dexLiquidity: string;
  cexListings: string[];
  contractRisk: string;
  whaleMovementPlaceholder: string;
  exchangeFlowsPlaceholder: string;
  socialSentimentPlaceholder: string;
  narrativeStrength: number;
  recentCatalysts: string[];
  thesisNotes: string;
  invalidatingConditions: string[];
  riskDashboard: RiskSignal[];
  whatToWatch: string[];
  isMock: boolean;
}

export interface ApiResponse<T> {
  data: T;
  source: string;
  timestamp: string;
  isMock: boolean;
  stale?: boolean;
}
