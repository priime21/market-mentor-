import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number, decimals = 2): string {
  if (value >= 1_000_000_000_000) return `$${(value / 1_000_000_000_000).toFixed(2)}T`;
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${value.toLocaleString(undefined, { maximumFractionDigits: decimals })}`;
  return `$${value.toFixed(decimals)}`;
}

export function formatPercent(value: number, decimals = 2): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(decimals)}%`;
}

export function formatChange(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}`;
}

export function getChangeColor(value: number): string {
  if (value > 0) return "text-positive";
  if (value < 0) return "text-negative";
  return "text-neutral";
}

export function getSentimentColor(sentiment: string): string {
  switch (sentiment) {
    case "Bullish":
      return "bg-positive/20 text-positive border-positive/30";
    case "Bearish":
      return "bg-negative/20 text-negative border-negative/30";
    default:
      return "bg-neutral/20 text-neutral border-neutral/30";
  }
}

export function getRiskColor(level: string): string {
  switch (level) {
    case "Low":
      return "bg-positive/20 text-positive border-positive/30";
    case "Medium":
      return "bg-warning/20 text-warning border-warning/30";
    case "High":
    case "Critical":
      return "bg-negative/20 text-negative border-negative/30";
    default:
      return "bg-neutral/20 text-neutral border-neutral/30";
  }
}

export function getLocalDateString(): string {
  return new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const DEMO_BANNER =
  "Demo data — not live market prices. Connect API keys in .env.local for real-time feeds.";

export const NAV_ITEMS = [
  { href: "/", label: "Global Dashboard", icon: "LayoutDashboard" },
  { href: "/markets", label: "Markets", icon: "TrendingUp" },
  { href: "/ai-sector", label: "AI Sector", icon: "Cpu" },
  { href: "/macro", label: "Macro", icon: "Globe" },
  { href: "/economic-calendar", label: "Economic Calendar", icon: "Calendar" },
  { href: "/crypto", label: "Crypto", icon: "Bitcoin" },
  { href: "/equity-watchlist", label: "Equity Watchlist", icon: "List" },
  { href: "/crypto-watchlist", label: "Crypto Watchlist", icon: "Coins" },
  { href: "/thesis-tracker", label: "Thesis Tracker", icon: "Target" },
  { href: "/news", label: "News Intelligence", icon: "Newspaper" },
  { href: "/alerts", label: "Alerts", icon: "Bell" },
  { href: "/saved", label: "Saved Intelligence", icon: "Bookmark" },
  { href: "/concepts", label: "Market Concepts", icon: "BookOpen" },
  { href: "/training", label: "Training Mode", icon: "GraduationCap", secondary: true },
] as const;
