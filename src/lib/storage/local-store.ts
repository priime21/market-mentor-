"use client";

import type { EquityWatchlistItem, CryptoWatchlistItem, Thesis, SavedIntelligence, AlertRule } from "@/types";
import {
  mockEquityWatchlistDefaults,
  mockCryptoWatchlistDefaults,
  mockThesesDefaults,
} from "@/lib/mock/data";

const KEYS = {
  equity: "mm_equity_watchlist",
  crypto: "mm_crypto_watchlist",
  theses: "mm_theses",
  saved: "mm_saved_intelligence",
  quiz: "mm_daily_quiz",
  missed: "mm_missed_questions",
  alertRules: "mm_alert_rules",
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

export const localStore = {
  getEquityWatchlist(): EquityWatchlistItem[] {
    const items = read<EquityWatchlistItem[]>(KEYS.equity, []);
    return items.length ? items : mockEquityWatchlistDefaults;
  },
  setEquityWatchlist(items: EquityWatchlistItem[]) {
    write(KEYS.equity, items);
  },
  getCryptoWatchlist(): CryptoWatchlistItem[] {
    const items = read<CryptoWatchlistItem[]>(KEYS.crypto, []);
    return items.length ? items : mockCryptoWatchlistDefaults;
  },
  setCryptoWatchlist(items: CryptoWatchlistItem[]) {
    write(KEYS.crypto, items);
  },
  getTheses(): Thesis[] {
    const items = read<Thesis[]>(KEYS.theses, []);
    return items.length ? items : mockThesesDefaults;
  },
  setTheses(items: Thesis[]) {
    write(KEYS.theses, items);
  },
  getSaved(): SavedIntelligence[] {
    return read<SavedIntelligence[]>(KEYS.saved, []);
  },
  setSaved(items: SavedIntelligence[]) {
    write(KEYS.saved, items);
  },
  getQuizForDate(date: string) {
    return read<{ date: string; questions: unknown[] } | null>(`${KEYS.quiz}_${date}`, null);
  },
  setQuizForDate(date: string, questions: unknown[]) {
    write(`${KEYS.quiz}_${date}`, { date, questions });
  },
  getMissedQuestions() {
    return read<unknown[]>(KEYS.missed, []);
  },
  setMissedQuestions(questions: unknown[]) {
    write(KEYS.missed, questions);
  },
  getAlertRules(): AlertRule[] {
    return read<AlertRule[]>(KEYS.alertRules, []);
  },
  setAlertRules(rules: AlertRule[]) {
    write(KEYS.alertRules, rules);
  },
};
