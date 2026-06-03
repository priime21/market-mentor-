'use strict';

/*
 * Hyperliquid Live Dashboard - front-end logic.
 *
 * Two data sources working together:
 *   1) REST (through our local proxy at /api/info): used for the initial
 *      "snapshot" of all markets and historical candles.
 *   2) WebSocket (straight to Hyperliquid): a live stream that pushes new
 *      prices, trades, and order book updates as they happen.
 */

// ----------------------------- Config ------------------------------------
const WS_URL = 'wss://api.hyperliquid.xyz/ws';
const TICKER_LIMIT = 60;        // how many markets to show in the list
const CTX_POLL_MS = 5000;       // how often we refresh OI / funding / volume
const TRADES_MAX = 50;
const OB_DEPTH = 13;            // rows per side in the order book

const INTERVAL_MS = {
  '1m': 60_000, '5m': 300_000, '15m': 900_000,
  '1h': 3_600_000, '4h': 14_400_000, '1d': 86_400_000,
};

// ----------------------------- State -------------------------------------
const state = {
  universe: [],            // [{name, szDecimals, maxLeverage, isDelisted}]
  ctx: {},                 // coin -> context object (funding, OI, vol, ...)
  mids: {},                // coin -> latest mid price (string)
  prevPrice: {},           // coin -> previous price (for flashing)
  selected: 'BTC',
  interval: '1h',
  sortKey: 'vol',
  sortDir: -1,             // -1 desc, 1 asc
  filter: '',
  historyReqId: 0,
};

// ----------------------------- Helpers ------------------------------------
const $ = (sel) => document.querySelector(sel);
const el = (id) => document.getElementById(id);

async function postInfo(body) {
  const r = await fetch('/api/info', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error('api ' + r.status);
  return r.json();
}

function num(x) { const n = +x; return Number.isFinite(n) ? n : 0; }

function fmtPrice(p) {
  p = num(p);
  if (p === 0) return '0';
  if (p >= 1000) return p.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  if (p >= 100) return p.toFixed(2);
  if (p >= 1) return p.toFixed(3);
  if (p >= 0.01) return p.toFixed(5);
  return p.toPrecision(4);
}

function fmtSize(sz, decimals) {
  const n = num(sz);
  const d = Number.isInteger(decimals) ? decimals : 3;
  return n.toLocaleString('en-US', { maximumFractionDigits: Math.min(d, 6) });
}

function fmtUsd(n) {
  n = num(n);
  const abs = Math.abs(n);
  if (abs >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (abs >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
  if (abs >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
  return '$' + n.toFixed(0);
}

function fmtPct(x, digits = 2) {
  const n = num(x) * 100;
  return (n >= 0 ? '+' : '') + n.toFixed(digits) + '%';
}

function fmtTime(ms) {
  const d = new Date(ms);
  return d.toLocaleTimeString('en-US', { hour12: false });
}

function signClass(n) { return num(n) > 0 ? 'pos' : num(n) < 0 ? 'neg' : ''; }

// Derived per-coin metrics used by the table + stats.
function coinMetrics(coin) {
  const c = state.ctx[coin] || {};
  const mid = num(state.mids[coin]) || num(c.midPx) || num(c.markPx);
  const prevDay = num(c.prevDayPx);
  const change = prevDay ? (mid - prevDay) / prevDay : 0;
  const oiUsd = num(c.openInterest) * (num(c.markPx) || mid);
  return {
    price: mid,
    change,
    oiUsd,
    volUsd: num(c.dayNtlVlm),
    funding: num(c.funding),
    mark: num(c.markPx),
    oracle: num(c.oraclePx),
  };
}

// ----------------------------- Status bar ---------------------------------
function setStatus(kind, text) {
  const dot = el('conn-dot');
  dot.className = 'dot ' + (kind === 'on' ? 'dot-on' : kind === 'bad' ? 'dot-bad' : 'dot-off');
  el('conn-text').textContent = text;
}
function touchUpdated() { el('last-update').textContent = fmtTime(Date.now()); }

// ----------------------------- Ticker table -------------------------------
function visibleCoins() {
  let list = state.universe.filter((u) => !u.isDelisted).map((u) => u.name);
  const f = state.filter.trim().toUpperCase();
  if (f) list = list.filter((c) => c.includes(f));

  list.sort((a, b) => {
    const ma = coinMetrics(a), mb = coinMetrics(b);
    let va, vb;
    switch (state.sortKey) {
      case 'name': return a.localeCompare(b) * state.sortDir;
      case 'price': va = ma.price; vb = mb.price; break;
      case 'chg': va = ma.change; vb = mb.change; break;
      case 'oi': va = ma.oiUsd; vb = mb.oiUsd; break;
      case 'funding': va = ma.funding; vb = mb.funding; break;
      default: va = ma.volUsd; vb = mb.volUsd; // vol
    }
    return (va - vb) * state.sortDir;
  });

  if (!f) {
    const top = list.slice(0, TICKER_LIMIT);
    if (!top.includes(state.selected) && list.includes(state.selected)) top.push(state.selected);
    return top;
  }
  return list.slice(0, 200);
}

function buildTicker() {
  const body = el('ticker-body');
  const coins = visibleCoins();
  body.innerHTML = '';
  const frag = document.createDocumentFragment();
  for (const coin of coins) {
    const m = coinMetrics(coin);
    const tr = document.createElement('tr');
    tr.dataset.coin = coin;
    if (coin === state.selected) tr.classList.add('selected');
    tr.innerHTML = `
      <td class="coin-cell">${coin}</td>
      <td class="px">${fmtPrice(m.price)}</td>
      <td class="chg ${signClass(m.change)}">${fmtPct(m.change)}</td>
      <td>${fmtUsd(m.oiUsd)}</td>
      <td>${fmtUsd(m.volUsd)}</td>
      <td class="${signClass(m.funding)}">${fmtPct(m.funding, 4)}</td>`;
    tr.addEventListener('click', () => selectCoin(coin));
    frag.appendChild(tr);
  }
  body.appendChild(frag);
}

// Light update: only refresh price + change cells (called on each price tick).
function refreshTickerPrices() {
  const rows = el('ticker-body').querySelectorAll('tr[data-coin]');
  rows.forEach((tr) => {
    const coin = tr.dataset.coin;
    const m = coinMetrics(coin);
    const pxCell = tr.querySelector('.px');
    if (!pxCell) return;
    const next = fmtPrice(m.price);
    if (pxCell.textContent !== next) {
      const prev = num(state.prevPrice[coin]);
      pxCell.textContent = next;
      if (m.price > prev) flash(pxCell, 'flash-up');
      else if (m.price < prev) flash(pxCell, 'flash-down');
    }
    const chg = tr.querySelector('.chg');
    if (chg) { chg.textContent = fmtPct(m.change); chg.className = 'chg ' + signClass(m.change); }
    state.prevPrice[coin] = m.price;
  });
}

function flash(node, cls) {
  node.classList.remove('flash-up', 'flash-down');
  void node.offsetWidth; // restart animation
  node.classList.add(cls);
}

// ----------------------------- Coin stats ---------------------------------
function renderCoinStats() {
  const coin = state.selected;
  const u = state.universe.find((x) => x.name === coin) || {};
  const m = coinMetrics(coin);
  el('sel-coin').textContent = coin;
  el('sel-price').textContent = fmtPrice(m.price);
  const pill = el('sel-change');
  pill.textContent = fmtPct(m.change);
  pill.className = 'chg-pill ' + signClass(m.change);

  el('st-mark').textContent = fmtPrice(m.mark || m.price);
  el('st-oracle').textContent = fmtPrice(m.oracle);
  el('st-oi').textContent = fmtUsd(m.oiUsd);
  el('st-vol').textContent = fmtUsd(m.volUsd);
  const f = el('st-funding');
  f.textContent = fmtPct(m.funding, 4);
  f.className = signClass(m.funding);
  el('st-lev').textContent = (u.maxLeverage || '?') + 'x';
}

// ----------------------------- Chart --------------------------------------
let chart, candleSeries, volSeries;

function initChart() {
  const container = el('chart');
  chart = LightweightCharts.createChart(container, {
    layout: { background: { color: 'transparent' }, textColor: '#6b7785', fontSize: 11 },
    grid: { vertLines: { color: '#161d28' }, horzLines: { color: '#161d28' } },
    rightPriceScale: { borderColor: '#1e2733' },
    timeScale: { borderColor: '#1e2733', timeVisible: true, secondsVisible: false },
    crosshair: { mode: 0 },
    width: container.clientWidth,
    height: container.clientHeight,
  });
  candleSeries = chart.addCandlestickSeries({
    upColor: '#1ec98b', downColor: '#f6465d',
    borderUpColor: '#1ec98b', borderDownColor: '#f6465d',
    wickUpColor: '#1ec98b', wickDownColor: '#f6465d',
  });
  volSeries = chart.addHistogramSeries({
    priceFormat: { type: 'volume' },
    priceScaleId: '',
    color: '#2a3650',
  });
  volSeries.priceScale().applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });

  const ro = new ResizeObserver(() => {
    chart.applyOptions({ width: container.clientWidth, height: container.clientHeight });
  });
  ro.observe(container);
}

async function loadHistory(coin, interval) {
  const reqId = ++state.historyReqId;
  const count = 300;
  const end = Date.now();
  const start = end - count * (INTERVAL_MS[interval] || 3_600_000);
  try {
    const candles = await postInfo({ type: 'candleSnapshot', req: { coin, interval, startTime: start, endTime: end } });
    if (reqId !== state.historyReqId) return; // a newer request superseded this one
    const cData = candles.map((k) => ({ time: Math.floor(k.t / 1000), open: num(k.o), high: num(k.h), low: num(k.l), close: num(k.c) }));
    const vData = candles.map((k) => ({ time: Math.floor(k.t / 1000), value: num(k.v), color: num(k.c) >= num(k.o) ? 'rgba(30,201,139,0.5)' : 'rgba(246,70,93,0.5)' }));
    candleSeries.setData(cData);
    volSeries.setData(vData);
    chart.timeScale().fitContent();
  } catch (err) {
    console.error('history load failed', err);
  }
}

function updateLiveCandle(k) {
  const t = Math.floor(k.t / 1000);
  candleSeries.update({ time: t, open: num(k.o), high: num(k.h), low: num(k.l), close: num(k.c) });
  volSeries.update({ time: t, value: num(k.v), color: num(k.c) >= num(k.o) ? 'rgba(30,201,139,0.5)' : 'rgba(246,70,93,0.5)' });
}

// ----------------------------- Order book ---------------------------------
function renderOrderBook(data) {
  if (!data || data.coin !== state.selected) return;
  const [bids, asks] = data.levels;
  el('ob-coin').textContent = data.coin;
  const u = state.universe.find((x) => x.name === data.coin) || {};

  const topAsks = asks.slice(0, OB_DEPTH);
  const topBids = bids.slice(0, OB_DEPTH);

  let cum = 0; const askRows = topAsks.map((l) => { cum += num(l.sz); return { ...l, cum }; });
  cum = 0; const bidRows = topBids.map((l) => { cum += num(l.sz); return { ...l, cum }; });
  const maxCum = Math.max(askRows.at(-1)?.cum || 0, bidRows.at(-1)?.cum || 0, 1);

  const rowHtml = (l, side) => {
    const w = (l.cum / maxCum) * 100;
    return `<div class="ob-row ${side}">
      <span class="px">${fmtPrice(l.px)}</span>
      <span class="sz">${fmtSize(l.sz, u.szDecimals)}</span>
      <span class="tot">${fmtSize(l.cum, u.szDecimals)}</span>
      <span class="depth-bar" style="width:${w}%"></span>
    </div>`;
  };

  el('ob-asks').innerHTML = askRows.map((l) => rowHtml(l, 'ask')).join('');
  el('ob-bids').innerHTML = bidRows.map((l) => rowHtml(l, 'bid')).join('');

  const bestBid = num(bids[0]?.px), bestAsk = num(asks[0]?.px);
  if (bestBid && bestAsk) {
    const mid = (bestBid + bestAsk) / 2;
    const spread = bestAsk - bestBid;
    const spreadPct = (spread / mid) * 100;
    el('ob-mid').textContent = fmtPrice(mid);
    el('ob-spread').textContent = 'spread ' + fmtPrice(spread) + ' (' + spreadPct.toFixed(3) + '%)';
  }
}

// ----------------------------- Trades -------------------------------------
function renderTrades(trades) {
  if (!Array.isArray(trades) || !trades.length) return;
  if (trades[0].coin !== state.selected) return;
  el('tr-coin').textContent = trades[0].coin;
  const u = state.universe.find((x) => x.name === trades[0].coin) || {};
  const container = el('trades');

  const frag = document.createDocumentFragment();
  for (const t of trades) {
    const buy = t.side === 'B';
    const row = document.createElement('div');
    row.className = 'tr-row new ' + (buy ? 'buy' : 'sell');
    row.innerHTML = `
      <span class="px">${fmtPrice(t.px)}</span>
      <span class="sz">${fmtSize(t.sz, u.szDecimals)}</span>
      <span class="tm">${fmtTime(t.time)}</span>`;
    frag.appendChild(row);
  }
  container.prepend(frag);
  while (container.children.length > TRADES_MAX) container.removeChild(container.lastChild);
}

// ----------------------------- WebSocket ----------------------------------
let ws, wsReady = false, pingTimer = null;
const subs = new Set(); // JSON strings of active subscriptions

function subKey(sub) { return JSON.stringify(sub); }

function subscribe(sub) {
  subs.add(subKey(sub));
  if (wsReady) ws.send(JSON.stringify({ method: 'subscribe', subscription: sub }));
}
function unsubscribe(sub) {
  subs.delete(subKey(sub));
  if (wsReady) ws.send(JSON.stringify({ method: 'unsubscribe', subscription: sub }));
}

function coinSubs(coin, interval) {
  return [
    { type: 'trades', coin },
    { type: 'l2Book', coin },
    { type: 'activeAssetCtx', coin },
    { type: 'candle', coin, interval },
  ];
}

function connectWs() {
  setStatus('off', 'connecting…');
  ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    wsReady = true;
    setStatus('on', 'live');
    // (re)send every tracked subscription
    subscribe({ type: 'allMids' });
    for (const c of coinSubs(state.selected, state.interval)) subscribe(c);
    // keep-alive ping
    clearInterval(pingTimer);
    pingTimer = setInterval(() => { if (wsReady) ws.send(JSON.stringify({ method: 'ping' })); }, 30_000);
  };

  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    handleWsMessage(msg);
  };

  ws.onclose = () => {
    wsReady = false;
    clearInterval(pingTimer);
    setStatus('bad', 'reconnecting…');
    setTimeout(connectWs, 1500);
  };
  ws.onerror = () => { try { ws.close(); } catch {} };
}

function handleWsMessage(msg) {
  const { channel, data } = msg;
  switch (channel) {
    case 'allMids':
      if (data && data.mids) {
        Object.assign(state.mids, data.mids);
        refreshTickerPrices();
        renderCoinStats();
        touchUpdated();
      }
      break;
    case 'activeAssetCtx':
      if (data && data.coin === state.selected && data.ctx) {
        state.ctx[data.coin] = { ...state.ctx[data.coin], ...data.ctx };
        renderCoinStats();
      }
      break;
    case 'l2Book':
      renderOrderBook(data);
      break;
    case 'trades':
      renderTrades(data);
      break;
    case 'candle':
      if (data && data.s === state.selected && data.i === state.interval) updateLiveCandle(data);
      break;
    default:
      break;
  }
}

// ----------------------------- Selection / intervals ----------------------
function selectCoin(coin) {
  if (coin === state.selected) return;
  const old = coinSubs(state.selected, state.interval);
  state.selected = coin;
  // swap websocket subscriptions to the new coin
  for (const s of old) unsubscribe(s);
  for (const s of coinSubs(coin, state.interval)) subscribe(s);
  // reset side panels
  el('trades').innerHTML = '';
  el('ob-asks').innerHTML = '';
  el('ob-bids').innerHTML = '';
  el('ob-mid').textContent = '—';
  buildTicker();
  renderCoinStats();
  loadHistory(coin, state.interval);
}

function setInterval_(interval) {
  if (interval === state.interval) return;
  unsubscribe({ type: 'candle', coin: state.selected, interval: state.interval });
  state.interval = interval;
  subscribe({ type: 'candle', coin: state.selected, interval });
  document.querySelectorAll('#interval-bar button').forEach((b) => b.classList.toggle('active', b.dataset.int === interval));
  loadHistory(state.selected, interval);
}

// ----------------------------- Market snapshot ----------------------------
async function loadMarkets() {
  const [meta, ctxs] = await postInfo({ type: 'metaAndAssetCtxs' });
  state.universe = meta.universe;
  meta.universe.forEach((u, i) => { state.ctx[u.name] = ctxs[i]; });
  if (!state.universe.find((u) => u.name === state.selected && !u.isDelisted)) {
    // default to the highest-volume coin if BTC is somehow unavailable
    const top = [...state.universe].filter((u) => !u.isDelisted)
      .sort((a, b) => num(state.ctx[b.name]?.dayNtlVlm) - num(state.ctx[a.name]?.dayNtlVlm))[0];
    if (top) state.selected = top.name;
  }
  buildTicker();
  renderCoinStats();
  touchUpdated();
}

async function pollMarkets() {
  try {
    const [meta, ctxs] = await postInfo({ type: 'metaAndAssetCtxs' });
    meta.universe.forEach((u, i) => { state.ctx[u.name] = { ...state.ctx[u.name], ...ctxs[i] }; });
    // rebuild only if not actively typing a search to avoid disrupting focus
    buildTicker();
    renderCoinStats();
  } catch (err) {
    console.error('poll failed', err);
  }
}

// ----------------------------- Wire up UI ---------------------------------
function wireUi() {
  el('search').addEventListener('input', (e) => { state.filter = e.target.value; buildTicker(); });

  document.querySelectorAll('#interval-bar button').forEach((b) => {
    b.addEventListener('click', () => setInterval_(b.dataset.int));
  });

  document.querySelectorAll('.ticker-table thead th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (state.sortKey === key) state.sortDir *= -1;
      else { state.sortKey = key; state.sortDir = key === 'name' ? 1 : -1; }
      buildTicker();
    });
  });
}

// ----------------------------- Boot ---------------------------------------
async function main() {
  wireUi();
  initChart();
  try {
    await loadMarkets();
    await loadHistory(state.selected, state.interval);
  } catch (err) {
    setStatus('bad', 'data error');
    console.error(err);
  }
  connectWs();
  setInterval(pollMarkets, CTX_POLL_MS);
}

document.addEventListener('DOMContentLoaded', main);
