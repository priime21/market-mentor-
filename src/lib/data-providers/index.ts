import type { ApiResponse } from "@/types";

export interface DataProvider<T> {
  fetch(): Promise<ApiResponse<T>>;
}

export interface MarketDataProviders {
  alphaVantage: { apiKey?: string };
  finnhub: { apiKey?: string };
  fred: { apiKey?: string };
  coingecko: { apiKey?: string };
  coinmarketcap: { apiKey?: string };
  openai: { apiKey?: string };
}

export function getProviderConfig(): MarketDataProviders {
  return {
    alphaVantage: { apiKey: process.env.ALPHA_VANTAGE_API_KEY },
    finnhub: { apiKey: process.env.FINNHUB_API_KEY },
    fred: { apiKey: process.env.FRED_API_KEY },
    coingecko: { apiKey: process.env.COINGECKO_API_KEY },
    coinmarketcap: { apiKey: process.env.COINMARKETCAP_API_KEY },
    openai: { apiKey: process.env.OPENAI_API_KEY },
  };
}

export function createMockResponse<T>(data: T, source = "Demo Data"): ApiResponse<T> {
  return {
    data,
    source,
    timestamp: new Date().toISOString(),
    isMock: true,
  };
}

// Placeholder interfaces for future API integration
export interface AlphaVantageProvider {
  getQuote(symbol: string): Promise<unknown>;
  getNewsSentiment(tickers: string): Promise<unknown>;
}

export interface FinnhubProvider {
  getQuote(symbol: string): Promise<unknown>;
  getCompanyNews(symbol: string, from: string, to: string): Promise<unknown>;
  getEarningsCalendar(from: string, to: string): Promise<unknown>;
}

export interface FREDProvider {
  getSeries(seriesId: string): Promise<unknown>;
}

export interface CoinGeckoProvider {
  getPrice(ids: string[]): Promise<unknown>;
  getGlobal(): Promise<unknown>;
}

export interface OpenAIProvider {
  summarize(text: string): Promise<string>;
  classifySentiment(text: string): Promise<string>;
  generateQuiz(context: string): Promise<unknown>;
}
