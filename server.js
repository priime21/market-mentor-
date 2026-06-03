'use strict';

/*
 * Hyperliquid Dashboard - local web server (zero dependencies).
 *
 * What this does, in plain English:
 *  - Serves the dashboard files in /public to your browser.
 *  - Acts as a safe middle-man ("proxy") for data requests so the browser
 *    never has to worry about cross-site blocking (CORS). The browser asks
 *    THIS server for data, and this server asks Hyperliquid, then passes it back.
 *
 * Live streaming data (prices, trades, order book) is opened DIRECTLY from the
 * browser to Hyperliquid over a WebSocket, which does not need a proxy.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8787;
const HOST = process.env.HOST || '127.0.0.1';
const HL_API = 'https://api.hyperliquid.xyz/info';
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

// Proxy POSTs from the browser to Hyperliquid's /info endpoint.
async function handleApi(req, res) {
  let raw = '';
  req.on('data', (c) => {
    raw += c;
    if (raw.length > 1e6) req.destroy(); // basic guard
  });
  req.on('end', async () => {
    try {
      const upstream = await fetch(HL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: raw || '{}',
        signal: AbortSignal.timeout(10000),
      });
      const text = await upstream.text();
      res.writeHead(upstream.status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(text);
    } catch (err) {
      sendJson(res, 502, { error: 'upstream_failed', detail: String(err) });
    }
  });
}

function serveStatic(req, res) {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  // Prevent path traversal: resolve and make sure it stays inside /public.
  const filePath = path.normalize(path.join(PUBLIC_DIR, urlPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    sendJson(res, 403, { error: 'forbidden' });
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      sendJson(res, 404, { error: 'not_found', path: urlPath });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/info') {
    handleApi(req, res);
    return;
  }
  if (req.method === 'GET') {
    serveStatic(req, res);
    return;
  }
  sendJson(res, 405, { error: 'method_not_allowed' });
});

server.listen(PORT, HOST, () => {
  console.log('');
  console.log('  Hyperliquid Dashboard is running!');
  console.log(`  Open this in your browser:  http://${HOST}:${PORT}`);
  console.log('');
  console.log('  Press Ctrl+C here to stop the server.');
  console.log('');
});
