#!/usr/bin/env node
/**
 * Local research desk + live market proxy
 * - Global: yahoo-finance2 (price, PE, PB, yield)
 * - Kenya: AFX NSE scrape (price, PE, EPS, dividend yield)
 *
 * Usage: node research-proxy.mjs
 * Open:  http://127.0.0.1:8765/ipo_undervalued_research.html
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YahooFinance from "yahoo-finance2";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8765);
const yf = new YahooFinance({ suppressNotices: ["yahooSurvey"] });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(body));
}

function nseCode(symbol) {
  return String(symbol || "")
    .trim()
    .toUpperCase()
    .replace(/\.NR$/i, "")
    .replace(/\.NA$/i, "")
    .replace(/\.KE$/i, "");
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      Accept: "text/html,application/json",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

/** Parse AFX NSE board list → { CODE: { price, name } } */
async function afxBoard() {
  const html = await fetchText("https://afx.kwayisi.org/nse/");
  const out = {};
  const re =
    /href=https:\/\/afx\.kwayisi\.org\/nse\/([a-z0-9]+)\.html[^>]*>([A-Z0-9]+)<\/a><td><a[^>]*>([^<]+)<\/a><td>[^<]*<td>([0-9,.]+)/gi;
  let m;
  while ((m = re.exec(html))) {
    const code = m[2].toUpperCase();
    const price = parseFloat(m[4].replace(/,/g, ""));
    if (Number.isFinite(price)) {
      out[code] = { symbol: code, name: m[3].replace(/&amp;/g, "&"), price, currency: "KES" };
    }
  }
  return out;
}

/** Parse AFX company page for PE / yield / EPS */
async function afxCompany(code) {
  const html = await fetchText(`https://afx.kwayisi.org/nse/${code.toLowerCase()}.html`);
  const grab = (label) => {
    const re = new RegExp(label + "<td(?:\\s[^>]*)?>([^<]+)", "i");
    const m = html.match(re);
    return m ? m[1].trim() : null;
  };
  const pe = parseFloat((grab("Price/Earning Ratio") || "").replace(/,/g, ""));
  const eps = parseFloat((grab("Earnings Per Share") || "").replace(/,/g, ""));
  const dps = parseFloat((grab("Dividend Per Share") || "").replace(/,/g, ""));
  const yRaw = grab("Dividend Yield") || "";
  const divYield = parseFloat(yRaw.replace("%", "").replace(/,/g, ""));
  const closeM = html.match(/Close<\/a><td>[^<]*<td>([0-9,.]+)/i) || html.match(/>([0-9]+\.[0-9]{2})<\/td><td>[+\-]/);
  // Prefer live board price; fall back to recent close in history table
  let price = null;
  const live = html.match(/Opening Price<td>[^<]+[\s\S]*?Day(?:'|’)s High Price<td>[^<]+/i);
  const hist = html.match(/<td>([0-9]{4}-[0-9]{2}-[0-9]{2})<\/td><td>[^<]*<\/td><td>([0-9,.]+)/);
  if (hist) price = parseFloat(hist[2].replace(/,/g, ""));
  return {
    pe: Number.isFinite(pe) ? pe : null,
    eps: Number.isFinite(eps) ? eps : null,
    dps: Number.isFinite(dps) ? dps : null,
    divYield: Number.isFinite(divYield) ? divYield : null,
    price: Number.isFinite(price) ? price : null,
  };
}

async function kenyaQuotes(symbols) {
  const board = await afxBoard();
  const results = [];
  for (const sym of symbols) {
    const code = nseCode(sym);
    const base = board[code];
    if (!base) continue;
    let extras = {};
    try {
      extras = await afxCompany(code);
    } catch {
      /* price-only still useful */
    }
    results.push({
      symbol: sym.toUpperCase().endsWith(".NR") ? sym.toUpperCase() : `${code}.NR`,
      shortName: base.name,
      regularMarketPrice: extras.price || base.price,
      trailingPE: extras.pe,
      // Approx PB not published → leave null
      priceToBook: null,
      trailingAnnualDividendYield:
        extras.divYield != null ? extras.divYield / 100 : null,
      currency: "KES",
      epsTrailingTwelveMonths: extras.eps,
      source: "afx",
    });
  }
  return results;
}

async function yahooQuotes(symbols) {
  const list = Array.isArray(symbols) ? symbols : [symbols];
  const out = [];
  for (const sym of list) {
    try {
      const q = await yf.quote(sym);
      if (!q || q.regularMarketPrice == null) continue;
      out.push({
        symbol: q.symbol || sym,
        shortName: q.shortName || q.longName || sym,
        regularMarketPrice: q.regularMarketPrice,
        trailingPE: q.trailingPE ?? q.forwardPE ?? null,
        priceToBook: q.priceToBook ?? null,
        trailingAnnualDividendYield: q.trailingAnnualDividendYield ?? null,
        dividendYield: q.dividendYield ?? null,
        currency: q.currency || "USD",
        source: "yahoo",
      });
    } catch {
      /* skip missing */
    }
  }
  return out;
}

function serveStatic(req, res) {
  let rel = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  if (rel === "/") rel = "/ipo_undervalued_research.html";
  const file = path.normalize(path.join(__dirname, rel.replace(/^\/+/, "")));
  if (!file.startsWith(__dirname)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  if (url.pathname === "/api/quotes" && req.method === "GET") {
    try {
      const symbols = (url.searchParams.get("symbols") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!symbols.length) return sendJson(res, 400, { error: "symbols required" });

      const ke = symbols.filter((s) => /\.(NR|NA|KE)$/i.test(s) || url.searchParams.get("market") === "KE");
      const global = symbols.filter((s) => !ke.includes(s));

      // Treat explicit NSE codes without suffix as Kenya when asked
      const keExtra = symbols.filter((s) => !s.includes(".") && url.searchParams.get("prefer") === "ke");

      const [keQuotes, yQuotes] = await Promise.all([
        ke.length || keExtra.length ? kenyaQuotes([...ke, ...keExtra]) : Promise.resolve([]),
        global.length ? yahooQuotes(global) : Promise.resolve([]),
      ]);

      return sendJson(res, 200, {
        quoteResponse: { result: [...keQuotes, ...yQuotes], error: null },
        meta: { kenya: keQuotes.length, global: yQuotes.length },
      });
    } catch (err) {
      return sendJson(res, 502, { error: String(err.message || err) });
    }
  }

  if (url.pathname === "/api/summary" && req.method === "GET") {
    // Compatibility shim — return quote-shaped fundamentals
    try {
      const symbol = (url.searchParams.get("symbol") || "").trim();
      if (!symbol) return sendJson(res, 400, { error: "symbol required" });
      const isKe = /\.(NR|NA|KE)$/i.test(symbol);
      const [q] = isKe ? await kenyaQuotes([symbol]) : await yahooQuotes([symbol]);
      if (!q) return sendJson(res, 404, { error: "not found" });
      return sendJson(res, 200, {
        quoteSummary: {
          result: [
            {
              price: {
                shortName: q.shortName,
                regularMarketPrice: { raw: q.regularMarketPrice },
                currency: q.currency,
              },
              summaryDetail: {
                trailingPE: q.trailingPE != null ? { raw: q.trailingPE } : undefined,
                dividendYield:
                  q.trailingAnnualDividendYield != null
                    ? { raw: q.trailingAnnualDividendYield }
                    : undefined,
              },
              defaultKeyStatistics: {
                priceToBook: q.priceToBook != null ? { raw: q.priceToBook } : undefined,
                trailingPE: q.trailingPE != null ? { raw: q.trailingPE } : undefined,
              },
            },
          ],
        },
      });
    } catch (err) {
      return sendJson(res, 502, { error: String(err.message || err) });
    }
  }

  serveStatic(req, res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`SmartAlgos research desk → http://127.0.0.1:${PORT}/ipo_undervalued_research.html`);
});
