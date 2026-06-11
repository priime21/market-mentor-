# Market Mentor

Personal high-level financial market intelligence dashboard for stocks, macroeconomics, AI, crypto, and global market events.

**This is not a trading advice app.** It provides institutional-style market intelligence, structured analysis, risk signals, and professional explanations — not buy/sell recommendations.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (schema ready; localStorage fallback for demo)
- **Recharts** (charts)
- **Lucide React** (icons)

## Local Setup

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone and enter the project
cd hyperliquid-dashboard

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Environment Variables

Add API keys to `.env.local` (never commit this file):

| Variable | Purpose |
|----------|---------|
| `OPENAI_API_KEY` | Ranking, summarization, quiz generation |
| `ALPHA_VANTAGE_API_KEY` | Equity quotes and news sentiment |
| `FINNHUB_API_KEY` | Equity data, news, earnings calendar |
| `FRED_API_KEY` | Macroeconomic data (CPI, GDP, etc.) |
| `COINGECKO_API_KEY` | Crypto prices and metadata |
| `COINMARKETCAP_API_KEY` | Crypto rankings and global stats |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase server-side operations |

See `.env.example` for the full list.

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. Add Supabase keys to `.env.local`
4. Enable Row Level Security policies (included in schema)

Until Supabase is configured, watchlists, theses, saved intelligence, and quiz data persist in **browser localStorage**.

## Navigation

| Section | Path | Description |
|---------|------|-------------|
| Global Dashboard | `/` | Daily command center |
| Markets | `/markets` | Sector performance and breadth |
| AI Sector | `/ai-sector` | AI stock and theme tracking |
| Macro | `/macro` | Economic indicators |
| Economic Calendar | `/economic-calendar` | Upcoming catalysts |
| Crypto | `/crypto` | Crypto market intelligence |
| Equity Watchlist | `/equity-watchlist` | Personal stock tracking |
| Crypto Watchlist | `/crypto-watchlist` | Personal coin tracking |
| Coin Deep Dive | `/crypto/[symbol]` | Individual asset analysis |
| Thesis Tracker | `/thesis-tracker` | Structured investment theses |
| News Intelligence | `/news` | Ranked market news |
| Alerts | `/alerts` | Trigger notifications |
| Saved Intelligence | `/saved` | Personal research library |
| Market Concepts | `/concepts` | Education library |
| Training Mode | `/training` | Analyst self-assessment |

## API Routes

Placeholder routes return mock data and are ready for real provider integration:

- `/api/market-summary` — Global dashboard data
- `/api/markets` — Market overview
- `/api/top-news` — Ranked news
- `/api/ai-sector` — AI sector data
- `/api/macro` — Macro indicators
- `/api/economic-calendar` — Calendar events
- `/api/equity-watchlist` — Equity watchlist CRUD
- `/api/crypto-summary` — Crypto dashboard
- `/api/crypto-prices` — Crypto price feeds
- `/api/crypto-news` — Crypto news
- `/api/crypto-watchlist` — Crypto watchlist CRUD
- `/api/coin-deep-dive?symbol=BTC` — Coin deep dive
- `/api/thesis-tracker` — Thesis CRUD
- `/api/alerts` — Alerts
- `/api/saved-intelligence` — Saved items
- `/api/market-concepts` — Concept library
- `/api/quiz/get-today` — Daily quiz set
- `/api/quiz/generate` — Generate quiz (OpenAI-ready)
- `/api/quiz/submit` — Submit quiz answers
- `/api/quiz/missed` — Missed questions

## Project Structure

```
src/
├── app/                    # Next.js pages and API routes
├── components/
│   ├── dashboard/          # Feature components
│   ├── layout/             # DashboardLayout, Sidebar, Header
│   └── ui/                 # Badges, shared UI
├── lib/
│   ├── data-providers/     # API provider interfaces
│   ├── mock/               # Demo data
│   ├── quiz/               # Quiz engine
│   ├── storage/            # localStorage fallback
│   └── supabase/           # Supabase client
└── types/                  # TypeScript definitions
supabase/
└── schema.sql              # Database schema
```

## Demo Data Notice

All market prices, macro figures, and news items are **clearly marked demo data**. The app displays a banner on each page indicating mock data status. Connect real API keys to replace demo feeds.

## Recommended API Integration Order

1. **Finnhub** — Equity quotes, news, and earnings (highest impact for watchlists)
2. **FRED** — Official macro data (replaces mock CPI, GDP, etc.)
3. **CoinGecko** — Crypto prices and market data
4. **OpenAI** — News ranking, summarization, and quiz generation
5. **DeFiLlama** — DeFi TVL and stablecoin data
6. **Alpha Vantage** — Supplementary equity and sentiment data

## Disclaimer

Market Mentor provides market intelligence and educational content only. It does not provide financial advice, trading recommendations, or personalized investment guidance. All data should be verified against primary sources before making decisions.
