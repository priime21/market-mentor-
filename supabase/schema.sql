-- Market Mentor Supabase Schema
-- Run this in Supabase SQL Editor

-- Profiles
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  display_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Equity Watchlist
CREATE TABLE IF NOT EXISTS equity_watchlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  ticker TEXT NOT NULL,
  company TEXT NOT NULL,
  sector TEXT,
  market_cap TEXT,
  notes TEXT,
  thesis TEXT,
  risk_level TEXT DEFAULT 'Medium',
  catalyst_watch TEXT,
  valuation_notes TEXT,
  invalidating_conditions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Crypto Watchlist
CREATE TABLE IF NOT EXISTS crypto_watchlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  coin_name TEXT NOT NULL,
  ticker TEXT NOT NULL,
  chain TEXT,
  contract_address TEXT,
  coingecko_id TEXT,
  coinmarketcap_id TEXT,
  dex_pair_address TEXT,
  narrative_category TEXT,
  notes TEXT,
  thesis TEXT,
  entry_notes TEXT,
  exit_notes TEXT,
  risk_level TEXT DEFAULT 'Medium',
  target_market_cap_notes TEXT,
  invalidating_conditions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Theses
CREATE TABLE IF NOT EXISTS theses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  asset TEXT NOT NULL,
  asset_type TEXT NOT NULL CHECK (asset_type IN ('equity', 'crypto')),
  core_thesis TEXT,
  narrative TEXT,
  major_catalysts JSONB DEFAULT '[]',
  market_pricing_in TEXT,
  upside_repricing JSONB DEFAULT '[]',
  key_risks JSONB DEFAULT '[]',
  invalidating_conditions JSONB DEFAULT '[]',
  data_to_change_view JSONB DEFAULT '[]',
  expected_timeframe TEXT,
  driver TEXT,
  overvaluation_conditions TEXT,
  undervaluation_conditions TEXT,
  status TEXT DEFAULT 'Active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Intelligence
CREATE TABLE IF NOT EXISTS saved_intelligence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  type TEXT NOT NULL,
  tags JSONB DEFAULT '[]',
  folder TEXT DEFAULT 'General',
  saved_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alerts
CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  alert_type TEXT NOT NULL,
  condition_text TEXT NOT NULL,
  triggered_at TIMESTAMPTZ,
  explanation TEXT,
  why_it_matters TEXT,
  assets_affected JSONB DEFAULT '[]',
  second_order_effects TEXT,
  risk_level TEXT DEFAULT 'Medium',
  related_thesis TEXT,
  related_watchlist TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily Market Briefings
CREATE TABLE IF NOT EXISTS daily_market_briefings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  briefing_date DATE NOT NULL,
  content JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- News Items
CREATE TABLE IF NOT EXISTS news_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  headline TEXT NOT NULL,
  source TEXT,
  published_at TIMESTAMPTZ,
  category TEXT,
  summary TEXT,
  assets_affected JSONB DEFAULT '[]',
  market_impact TEXT,
  sentiment TEXT,
  confidence TEXT,
  narrative_strength INTEGER,
  second_order_effects TEXT,
  signal_vs_noise TEXT,
  importance_score INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Source Snapshots
CREATE TABLE IF NOT EXISTS source_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_type TEXT NOT NULL,
  snapshot_data JSONB NOT NULL,
  captured_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily Quiz Sets
CREATE TABLE IF NOT EXISTS daily_quiz_sets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  quiz_date DATE NOT NULL,
  quiz_type TEXT NOT NULL DEFAULT 'daily',
  source_snapshot_id UUID REFERENCES source_snapshots(id),
  questions_json JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, quiz_date, quiz_type)
);

-- Quiz Attempts
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  quiz_set_id UUID REFERENCES daily_quiz_sets(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  accuracy NUMERIC(5,2),
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Quiz Answers
CREATE TABLE IF NOT EXISTS quiz_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID REFERENCES quiz_attempts(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  selected_key TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  answered_at TIMESTAMPTZ DEFAULT NOW()
);

-- Missed Questions
CREATE TABLE IF NOT EXISTS missed_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  question_json JSONB NOT NULL,
  missed_at TIMESTAMPTZ DEFAULT NOW(),
  retaken BOOLEAN DEFAULT FALSE
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_equity_watchlist_user ON equity_watchlist(user_id);
CREATE INDEX IF NOT EXISTS idx_crypto_watchlist_user ON crypto_watchlist(user_id);
CREATE INDEX IF NOT EXISTS idx_theses_user ON theses(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_intelligence_user ON saved_intelligence(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_user ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_quiz_sets_user_date ON daily_quiz_sets(user_id, quiz_date);
CREATE INDEX IF NOT EXISTS idx_news_items_importance ON news_items(importance_score DESC);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE equity_watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE crypto_watchlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE theses ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_intelligence ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_quiz_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE missed_questions ENABLE ROW LEVEL SECURITY;

-- RLS Policies (user owns their data)
CREATE POLICY "Users manage own profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users manage own equity watchlist" ON equity_watchlist FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own crypto watchlist" ON crypto_watchlist FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own theses" ON theses FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own saved intelligence" ON saved_intelligence FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own alerts" ON alerts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own quiz sets" ON daily_quiz_sets FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own quiz attempts" ON quiz_attempts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own quiz answers" ON quiz_answers FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users manage own missed questions" ON missed_questions FOR ALL USING (auth.uid() = user_id);
