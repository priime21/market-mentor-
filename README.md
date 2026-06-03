# Hyperliquid Live Dashboard

A real-time, dark-themed market dashboard for [Hyperliquid](https://hyperliquid.xyz),
built with plain HTML/CSS/JavaScript and a tiny zero-dependency Node.js server.
It uses **public market data only** — no account, wallet, or API key required.

![status](https://img.shields.io/badge/data-live-1ec98b) ![deps](https://img.shields.io/badge/dependencies-none-4fd1c5)

## What it shows

- **Markets list** — live price, 24h % change, open interest, 24h volume, and funding rate for the top markets (sortable + searchable).
- **Candlestick chart** — price history with selectable timeframe (1m → 1d) and a volume sub-chart.
- **Coin stats** — mark price, oracle price, open interest, 24h volume, funding rate, max leverage for the selected coin.
- **Order book** — live bids/asks with depth bars and the current spread.
- **Recent trades** — a live stream of executed trades.

Click any coin in the Markets list to load it into the chart, order book, and trades panels.

## How it works (in plain English)

```
  Your Browser  ──HTTP──▶  Local Node server (server.js)  ──▶  Hyperliquid REST API
        │                  (serves the page + proxies                (snapshots, history)
        │                   data requests to avoid CORS)
        │
        └──────────── WebSocket (direct) ───────────────▶  Hyperliquid WebSocket
                       (live prices, trades, order book, candles)
```

- The **Node server** serves the dashboard files and forwards data requests to Hyperliquid (this avoids browser "cross-site" blocking).
- The **browser** opens a **WebSocket** straight to Hyperliquid for the real-time stream.

## Run it

You need [Node.js](https://nodejs.org) (version 18 or newer — it has built-in `fetch`).

```bash
cd ~/hyperliquid-dashboard
node server.js
```

Then open the printed URL in your browser (default: <http://127.0.0.1:8787>).

To use a different port:

```bash
PORT=3000 node server.js
```

Press `Ctrl+C` in the terminal to stop the server.

## Files

| File | Purpose |
| --- | --- |
| `server.js` | Local web server + data proxy (no dependencies). |
| `public/index.html` | Page structure. |
| `public/styles.css` | Dark trading-terminal styling. |
| `public/app.js` | All the live logic: WebSocket streams, REST polling, rendering. |

## Notes

- Educational/informational only — **not financial advice**.
- All data comes from Hyperliquid's public endpoints (`api.hyperliquid.xyz`).
