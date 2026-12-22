#!/usr/bin/env node
/* Revora PC sync server.
   Stores all Revora data in a JSON file on this PC and serves the Revora web app,
   so this PC and other devices on the same Wi-Fi can sync without an account.

   Usage: node scripts/sync-server.mjs [--lan] [--port 4174] [--dir <folder>] [--code <code>]
   From the revora folder: npm run sync            (this PC only)
                           npm run sync -- --lan   (other devices on the same Wi-Fi, with a pairing code)
*/
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const APP_ROOT = path.resolve(HERE, "..");
export const DEFAULT_PORT = 4174;
export const DEFAULT_DIR = path.join(APP_ROOT, "sync-data");
export const STORE_FILE = "revora-sync.json";
export const MAX_BODY = 6 * 1024 * 1024;
export const MAX_VALUE = 2 * 1024 * 1024;
export const MAX_KEYS = 200;
export const MAX_SKEW_MS = 5 * 60 * 1000;
/* Pages other than this sync server that may use it: the local app (127.0.0.1 or localhost, any port) and the hosted site. */
export const APP_ORIGINS = ["https://revora-learn.vercel.app", "https://revora-puce.vercel.app"];
const KEY_RE = /^revora_[a-z0-9_]+_v1$/;

export const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8"
};

/* ---------- shared validation ---------- */

export function keyAllowed(k) {
  return typeof k === "string" && k.length <= 60 && KEY_RE.test(k);
}

export function defaultState() {
  return { app: "revora-sync", schema: 1, revision: 0, updatedAt: 0, keys: {}, devices: {} };
}

function hasOwn(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); }

export function sanitiseDevice(d) {
  const id = d && typeof d.id === "string" ? d.id.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40) : "";
  const name = d && typeof d.name === "string" ? d.name.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 60) : "";
  return { id: id, name: name || "Device" };
}

export function sanitizeState(raw) {
  const out = defaultState();
  if (!raw || typeof raw !== "object") return out;
  out.revision = Math.max(0, Math.round(Number(raw.revision) || 0));
  out.updatedAt = Math.max(0, Math.round(Number(raw.updatedAt) || 0));
  const keys = raw.keys && typeof raw.keys === "object" ? raw.keys : {};
  Object.keys(keys).slice(0, MAX_KEYS).forEach(function (k) {
    if (!keyAllowed(k)) return;
    const e = keys[k];
    if (!e || typeof e !== "object") return;
    const deleted = !!e.deleted;
    if (!deleted && (typeof e.value !== "string" || e.value.length > MAX_VALUE)) return;
    out.keys[k] = {
      value: deleted ? "" : e.value,
      updatedAt: Math.max(0, Math.round(Number(e.updatedAt) || 0)),
      deleted: deleted,
      device: typeof e.device === "string" ? e.device.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40) : ""
    };
  });
  const devices = raw.devices && typeof raw.devices === "object" ? raw.devices : {};
  const list = Object.keys(devices).map(function (id) {
    const d = sanitiseDevice(Object.assign({ id: id }, devices[id] && typeof devices[id] === "object" ? devices[id] : {}));
    return { id: d.id || id.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40), name: d.name, lastSeenAt: Math.max(0, Math.round(Number(devices[id] && devices[id].lastSeenAt) || 0)) };
  }).filter(function (d) { return d.id; }).sort(function (a, b) { return b.lastSeenAt - a.lastSeenAt; }).slice(0, 40);
  list.forEach(function (d) { out.devices[d.id] = { name: d.name, lastSeenAt: d.lastSeenAt }; });
  return out;
}

/* ---------- disk store ---------- */

export function loadStore(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, STORE_FILE);
  let raw = null;
  try { raw = fs.readFileSync(file, "utf8"); } catch (e) { return { state: defaultState(), loaded: false, file: file, repaired: false }; }
  try {
    return { state: sanitizeState(JSON.parse(raw)), loaded: true, file: file, repaired: false };
  } catch (e) {
    /* Keep the damaged file aside so nothing is lost, then start clean. */
    try { fs.renameSync(file, file + ".broken-" + Date.now()); } catch (err) { /* keep going */ }
    return { state: defaultState(), loaded: false, file: file, repaired: true };
  }
}

export function saveStore(dir, state) {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, STORE_FILE);
  const tmp = file + ".tmp-" + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
  fs.renameSync(tmp, file);
  return file;
}

/* Newest change wins for each data section. A tie is broken by device id, so every device agrees. */
export function mergeChanges(state, changes, device, now) {
  let accepted = 0;
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) return 0;
  const dev = sanitiseDevice(device);
  const nowNum = Math.round(Number(now) || 0);
  const maxTs = nowNum > 0 ? nowNum + MAX_SKEW_MS : 0;
  Object.keys(changes).slice(0, MAX_KEYS + 50).forEach(function (key) {
    if (!keyAllowed(key)) return;
    const inc = changes[key];
    if (!inc || typeof inc !== "object") return;
    let ts = Math.round(Number(inc.updatedAt) || 0);
    if (!(ts > 0)) return;
    /* Do not trust a clock far in the future: one device with a wrong clock would block every later change. */
    if (maxTs > 0 && ts > maxTs) ts = maxTs;
    const deleted = !!inc.deleted;
    let value = "";
    if (!deleted) {
      if (typeof inc.value !== "string" || inc.value.length > MAX_VALUE) return;
      value = inc.value;
    }
    const cur = state.keys[key];
    if (cur) {
      if (ts < cur.updatedAt) return;
      if (ts === cur.updatedAt) {
        if (cur.deleted === deleted && cur.value === value) return;
        if (dev.id <= String(cur.device || "")) return;
      }
    }
    state.keys[key] = { value: value, updatedAt: ts, deleted: deleted, device: dev.id };
    accepted += 1;
  });
  if (accepted) {
    state.revision = (Number(state.revision) || 0) + 1;
    state.updatedAt = Math.max(0, Math.round(Number(now) || 0));
  }
  return accepted;
}

export function codeMatches(given, code) {
  const a = String(given == null ? "" : given);
  const b = String(code || "");
  if (!b || a.length !== b.length) return false;
  try { return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b)); } catch (e) { return false; }
}

function isLoopback(req) {
  const a = req && req.socket ? String(req.socket.remoteAddress || "") : "";
  return a === "127.0.0.1" || a === "::1" || a === "::ffff:127.0.0.1";
}

/* Only Revora's own pages may use the sync API: pages served by this server, the local app
   (127.0.0.1 or localhost, any port) and the hosted site. Other websites are refused. */
function isAllowedOrigin(req) {
  const origin = req && req.headers ? req.headers.origin : "";
  if (!origin) return true;
  if (typeof origin !== "string" || origin === "null") return false;
  if (/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin)) return true;
  if (APP_ORIGINS.indexOf(origin) >= 0) return true;
  const host = String((req.headers && req.headers.host) || "");
  if (!host) return false;
  try { const o = new URL(origin); return (o.protocol === "http:" || o.protocol === "https:") && o.host === host; } catch (e) { return false; }
}

function corsHeaders(origin) {
  const h = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, x-revora-code",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin"
  };
  if (origin) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Private-Network"] = "true";
  }
  return h;
}

function sendJson(res, status, obj, origin) {
  const body = JSON.stringify(obj);
  res.writeHead(status, Object.assign({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(body)
  }, corsHeaders(origin)));
  res.end(body);
}

function readBody(req, limit) {
  return new Promise(function (resolve, reject) {
    const chunks = [];
    let size = 0;
    let tooBig = false;
    let done = false;
    function finish(err, value) { if (done) return; done = true; if (err) reject(err); else resolve(value); }
    req.on("data", function (c) {
      if (done) return;
      size += c.length;
      if (size > limit) {
        tooBig = true;
        chunks.length = 0;
        /* Read and drop the rest so the sender gets a clean 413 answer. Stop a huge upload. */
        if (size > limit * 8) {
          finish(Object.assign(new Error("too big"), { tooBig: true }));
          try { req.destroy(); } catch (e) { /* noop */ }
        }
        return;
      }
      if (!tooBig) chunks.push(c);
    });
    req.on("end", function () {
      if (tooBig) finish(Object.assign(new Error("too big"), { tooBig: true }));
      else finish(null, Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", function (err) { finish(err); });
  });
}

/* ---------- server ---------- */

export function createSyncServer(options) {
  const opts = options || {};
  const root = path.resolve(opts.root || APP_ROOT);
  const dir = path.resolve(opts.dir || path.join(root, "sync-data"));
  const host = opts.host || "127.0.0.1";
  const port = opts.port == null ? DEFAULT_PORT : Number(opts.port);
  const requireAll = !!opts.requireCode;
  const maxBody = Number(opts.maxBody) > 0 ? Number(opts.maxBody) : MAX_BODY;
  const nowFn = typeof opts.now === "function" ? opts.now : function () { return Date.now(); };
  const log = typeof opts.log === "function" ? opts.log : (opts.quiet ? function () {} : function (m) { console.log(m); });
  const loaded = loadStore(dir);
  let state = loaded.state;
  const failures = new Map();

  function needsCode(req) { return requireAll || !isLoopback(req); }

  async function handle(req, res) {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let pathname = "/";
    try { pathname = decodeURIComponent(url.pathname); } catch (e) { pathname = url.pathname; }
    /* Only Revora's own pages may use the sync API. Other websites open on this PC are refused. */
    if (!isAllowedOrigin(req)) {
      res.writeHead(403, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(JSON.stringify({ ok: false, error: "origin", message: "This page is not allowed to use PC sync." }));
      return;
    }
    const origin = typeof req.headers.origin === "string" ? req.headers.origin : "";
    if (method(req) === "OPTIONS") {
      res.writeHead(204, corsHeaders(origin));
      res.end();
      return;
    }
    if (pathname === "/api/sync/info" && method(req) === "GET") {
      sendJson(res, 200, {
        ok: true, app: "revora-sync", version: 1, name: os.hostname(),
        needsCode: needsCode(req), lan: !(host === "127.0.0.1" || host === "localhost" || host === "::1"),
        time: nowFn()
      }, origin);
      return;
    }
    if (pathname === "/api/sync" && method(req) === "POST") {
      const ip = req.socket ? String(req.socket.remoteAddress || "") : "";
      const now = nowFn();
      const rate = failures.get(ip);
      if (rate && rate.count >= 20 && now < rate.resetAt) {
        sendJson(res, 429, { ok: false, error: "rate", message: "Too many wrong pairing codes. Wait 5 minutes and try again." }, origin);
        return;
      }
      if (needsCode(req) && !codeMatches(req.headers["x-revora-code"], code)) {
        const cur = rate && now < rate.resetAt ? rate : { count: 0, resetAt: now + 5 * 60 * 1000 };
        cur.count += 1;
        failures.set(ip, cur);
        sendJson(res, 401, { ok: false, error: "code", message: "The pairing code is wrong." }, origin);
        return;
      }
      failures.delete(ip);
      let raw = "";
      try {
        raw = await readBody(req, maxBody);
      } catch (err) {
        if (err && err.tooBig) sendJson(res, 413, { ok: false, error: "big", message: "The data is too big for PC sync." }, origin);
        else throw err;
        return;
      }
      let payload = null;
      try { payload = JSON.parse(raw); } catch (e) { payload = null; }
      if (!payload || typeof payload !== "object" || payload.app !== "revora") {
        sendJson(res, 400, { ok: false, error: "app", message: "This request is not from Revora." }, origin);
        return;
      }
      const device = sanitiseDevice(payload.device);
      if (!device.id) {
        sendJson(res, 400, { ok: false, error: "device", message: "The device name is missing." }, origin);
        return;
      }
      const changes = payload.changes && typeof payload.changes === "object" && !Array.isArray(payload.changes) ? payload.changes : {};
      let next = JSON.parse(JSON.stringify(state));
      const accepted = mergeChanges(next, changes, device, now);
      next.devices[device.id] = { name: device.name, lastSeenAt: now };
      next = trimDevices(next);
      try {
        saveStore(dir, next);
        state = next;
      } catch (e) {
        sendJson(res, 500, { ok: false, error: "save", message: "The PC could not save the data. Check that the disk has free space." }, origin);
        return;
      }
      if (accepted) log("[sync] " + device.name + " (" + device.id + "): saved " + accepted + " change" + (accepted === 1 ? "" : "s") + " to " + path.join(dir, STORE_FILE));
      const deviceCount = Object.keys(state.devices).length;
      sendJson(res, 200, {
        ok: true, app: "revora-sync", name: os.hostname(), time: now,
        revision: state.revision, updatedAt: state.updatedAt, changed: accepted,
        devices: deviceCount, keys: state.keys
      }, origin);
      return;
    }
    if (req.method === "GET" || req.method === "HEAD") {
      serveStatic(req, res, pathname);
      return;
    }
    sendJson(res, 404, { ok: false, error: "notfound", message: "Not found." }, origin);
  }

  function method(req) { return String(req.method || "GET").toUpperCase(); }

  function serveStatic(req, res, pathname) {
    /* Only the app itself. Scripts, sync data and dot files are never served. */
    let rel = pathname;
    if (rel === "/") rel = "/index.html";
    const allowed = rel === "/index.html" || rel === "/manifest.webmanifest" || rel === "/sw.js" || rel.startsWith("/assets/");
    if (!allowed || rel.indexOf("..") >= 0 || rel.indexOf("\\") >= 0 || rel.indexOf("\0") >= 0) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
      res.end("Not found");
      return;
    }
    const file = path.resolve(root, "." + rel);
    const assetsRoot = path.join(root, "assets");
    if (rel.startsWith("/assets/") ? !file.startsWith(assetsRoot + path.sep) : file !== path.join(root, rel.slice(1))) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
      res.end("Not found");
      return;
    }
    let stat = null;
    try { stat = fs.statSync(file); } catch (e) { stat = null; }
    if (!stat || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
      res.end("Not found");
      return;
    }
    if (rel === "/index.html") {
      /* Mark pages served by this server, so the app pre-fills its own address for other devices. */
      let html = "";
      try { html = fs.readFileSync(file, "utf8"); } catch (e) { html = ""; }
      if (html.indexOf('name="revora-sync-server"') < 0) {
        html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + '\n<meta name="revora-sync-server" content="1">'; }) : html;
      }
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": Buffer.byteLength(html),
        "Cache-Control": "no-cache"
      });
      if (method(req) === "HEAD") res.end(); else res.end(html);
      return;
    }
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "no-cache"
    });
    if (method(req) === "HEAD") { res.end(); return; }
    fs.createReadStream(file).on("error", function () { try { res.end(); } catch (e) { /* noop */ } }).pipe(res);
  }

  const server = http.createServer(function (req, res) {
    handle(req, res).catch(function (err) {
      log("[sync] error: " + (err && err.message ? err.message : err));
      try {
        if (!res.headersSent) sendJson(res, 500, { ok: false, error: "server", message: "The PC sync server hit an error." });
        else res.end();
      } catch (e) { /* noop */ }
    });
  });

  const code = String(opts.code || crypto.randomInt(0, 1000000)).padStart(6, "0").replace(/[^A-Za-z0-9]/g, "").slice(0, 12) || "000000";

  return new Promise(function (resolve, reject) {
    server.once("error", reject);
    server.listen(port, host, function () {
      const addr = server.address();
      const shownHost = host === "0.0.0.0" || host === "::" ? "127.0.0.1" : host;
      resolve({
        server: server, port: addr.port, host: host, dir: dir, file: path.join(dir, STORE_FILE), code: code, lan: !(host === "127.0.0.1" || host === "localhost" || host === "::1"),
        root: root, url: "http://" + shownHost + ":" + addr.port,
        getState: function () { return state; },
        close: function () {
          return new Promise(function (res2) {
            server.close(function () { res2(); });
            if (typeof server.closeAllConnections === "function") { try { server.closeAllConnections(); } catch (e) { /* noop */ } }
          });
        }
      });
    });
  });
}

function trimDevices(state) {
  const list = Object.keys(state.devices).map(function (id) {
    return { id: id, lastSeenAt: Number(state.devices[id] && state.devices[id].lastSeenAt) || 0 };
  }).sort(function (a, b) { return b.lastSeenAt - a.lastSeenAt; });
  if (list.length <= 30) return state;
  list.slice(30).forEach(function (d) { delete state.devices[d.id]; });
  return state;
}

/* ---------- command line ---------- */

export function parseArgs(argv) {
  const out = { lan: false, port: DEFAULT_PORT, dir: DEFAULT_DIR, code: "", help: false };
  const args = argv || [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--lan") out.lan = true;
    else if (a === "--port") out.port = Number(args[++i]) || DEFAULT_PORT;
    else if (a === "--dir") out.dir = path.resolve(String(args[++i] || DEFAULT_DIR));
    else if (a === "--code") out.code = String(args[++i] || "");
    else if (a === "--help" || a === "-h") out.help = true;
  }
  return out;
}

function lanAddresses() {
  const out = [];
  try {
    const nets = os.networkInterfaces();
    Object.keys(nets).forEach(function (name) {
      (nets[name] || []).forEach(function (n) {
        if (n && n.family === "IPv4" && !n.internal) out.push(n.address);
      });
    });
  } catch (e) { /* noop */ }
  return out;
}

function helpText() {
  return [
    "Revora PC sync server",
    "",
    "Usage: npm run sync [-- options]     (or: node scripts/sync-server.mjs [options])",
    "",
    "  --lan            Let other devices on the same Wi-Fi connect (needs the pairing code).",
    "  --port <number>  Port to use (default " + DEFAULT_PORT + ").",
    "  --dir <folder>   Folder for the sync file (default revora/sync-data).",
    "  --code <code>    Use a fixed pairing code (default: a new random code each start).",
    "  --help           Show this help.",
    "",
    "The sync file holds all Revora data for this PC: " + path.join(DEFAULT_DIR, STORE_FILE)
  ].join("\n");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) { console.log(helpText()); return; }
  let srv = null;
  try {
    srv = await createSyncServer({ port: args.port, host: args.lan ? "0.0.0.0" : "127.0.0.1", dir: args.dir, code: args.code || undefined, root: APP_ROOT });
  } catch (err) {
    if (err && err.code === "EADDRINUSE") {
      console.error("Port " + args.port + " is already in use. Is the sync server already running? Use --port to pick another port.");
      process.exitCode = 1;
      return;
    }
    console.error("Could not start PC sync: " + (err && err.message ? err.message : err));
    process.exitCode = 1;
    return;
  }
  console.log("");
  console.log("Revora PC sync is running.");
  console.log("  On this PC:   " + srv.url);
  console.log("  Sync file:    " + srv.file);
  if (args.lan) {
    console.log("  Pairing code: " + srv.code + "   (needed on other devices)");
    const ips = lanAddresses();
    if (ips.length) {
      console.log("  On other devices on the same Wi-Fi, open:");
      ips.forEach(function (ip) { console.log("    http://" + ip + ":" + srv.port); });
    } else {
      console.log("  No Wi-Fi or network address was found. Connect the PC to Wi-Fi and start again.");
    }
    console.log("  The pairing code is new each time the server starts.");
  } else {
    console.log("  Other devices: start with  npm run sync -- --lan  and use the pairing code shown here.");
  }
  console.log("  Keep this window open while Revora syncs. Press Ctrl+C to stop.");
  console.log("");
  const stop = function () { srv.close().then(function () { process.exit(0); }); };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();
