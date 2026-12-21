/* Revora desktop shell (Electron).
   Loads the bundled static app from ./app (copied by scripts/prepare-app.mjs).
   Run with --smoke to check that the bundled app boots, then exit. */
"use strict";

const { app, BrowserWindow, Menu, shell } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const SMOKE = process.argv.includes("--smoke") || process.env.REVORA_SMOKE === "1";
const WEBSITE_URL = "https://revora-learn.vercel.app";
const GITHUB_URL = "https://github.com/uzairahm014/revora";
const APP_DIR = path.join(__dirname, "app");
/* Hash routing stays inside this folder. Any other link opens in the system browser. */
const APP_URL_PREFIX = pathToFileURL(APP_DIR + path.sep).href;

app.setName("Revora");
if (SMOKE) app.disableHardwareAcceleration();

function isExternal(url) {
  return /^https?:\/\//i.test(String(url || ""));
}

function runtimeIcon() {
  const file = process.platform === "win32" ? "icon.ico" : "icon.png";
  const full = path.join(__dirname, "runtime", file);
  return fs.existsSync(full) ? full : undefined;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 380,
    minHeight: 600,
    show: false,
    backgroundColor: "#f5f2e9",
    title: "Revora",
    icon: runtimeIcon(),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: true
    }
  });

  win.once("ready-to-show", function () {
    if (!SMOKE) win.show();
  });

  /* target=_blank links (for example the app downloads) open in the system browser. */
  win.webContents.setWindowOpenHandler(function (details) {
    if (isExternal(details.url)) shell.openExternal(details.url);
    return { action: "deny" };
  });

  /* Never let the app window navigate away from the bundled files. */
  win.webContents.on("will-navigate", function (event, url) {
    if (String(url).startsWith(APP_URL_PREFIX)) return;
    event.preventDefault();
    if (isExternal(url)) shell.openExternal(url);
  });

  const indexFile = path.join(APP_DIR, "index.html");
  if (!fs.existsSync(indexFile)) {
    console.error("Revora: bundled app is missing. Run `npm run prepare-app` first.");
    if (SMOKE) { console.log("SMOKE_FAIL bundled app missing"); app.exit(1); }
    return win;
  }
  win.loadFile(indexFile);
  return win;
}

function buildMenu() {
  const isMac = process.platform === "darwin";
  const template = [];
  if (isMac) template.push({ role: "appMenu" });
  template.push({
    label: "File",
    submenu: [isMac ? { role: "close" } : { role: "quit" }]
  });
  template.push({ role: "editMenu" });
  template.push({
    label: "View",
    submenu: [
      { role: "reload" },
      { role: "forceReload" },
      { type: "separator" },
      { role: "resetZoom" },
      { role: "zoomIn" },
      { role: "zoomOut" },
      { type: "separator" },
      { role: "togglefullscreen" }
    ]
  });
  template.push({ role: "windowMenu" });
  template.push({
    role: "help",
    submenu: [
      { label: "Revora website", click: function () { shell.openExternal(WEBSITE_URL); } },
      { label: "Revora on GitHub", click: function () { shell.openExternal(GITHUB_URL); } },
      { label: "Get the iPhone app (.ipa)", click: function () { shell.openExternal(GITHUB_URL + "/releases"); } }
    ]
  });
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function runSmoke(win) {
  let done = false;
  const finish = function (code, line) {
    if (done) return;
    done = true;
    console.log(line);
    app.exit(code);
  };
  const timer = setTimeout(function () {
    finish(1, "SMOKE_FAIL timeout waiting for the app to load");
  }, 25000);

  win.webContents.once("did-finish-load", function () {
    const probe =
      "JSON.stringify({" +
      "title: document.title," +
      "questions: (window.RevoraBank && window.RevoraBank.stats) ? window.RevoraBank.stats.totalQuestions : 0," +
      "topics: (window.RevoraBank && window.RevoraBank.stats) ? window.RevoraBank.stats.totalTopics : 0," +
      "subjects: (window.RevoraBank && window.RevoraBank.stats) ? window.RevoraBank.stats.totalSubjects : 0," +
      "plus: !!window.RevoraPlus" +
      "})";
    win.webContents.executeJavaScript(probe, true).then(function (raw) {
      clearTimeout(timer);
      let info = null;
      try { info = JSON.parse(raw); } catch (err) { info = null; }
      if (info && info.questions > 0 && /Revora/.test(String(info.title))) {
        finish(0, "SMOKE_OK title=" + JSON.stringify(info.title) + " questions=" + info.questions +
          " topics=" + info.topics + " subjects=" + info.subjects + " plus=" + info.plus);
      } else {
        finish(1, "SMOKE_FAIL unexpected page " + raw);
      }
    }, function (err) {
      clearTimeout(timer);
      finish(1, "SMOKE_FAIL " + (err && err.message ? err.message : String(err)));
    });
  });

  win.webContents.once("did-fail-load", function (_event, code, description, url) {
    clearTimeout(timer);
    finish(1, "SMOKE_FAIL did-fail-load " + code + " " + description + " " + url);
  });
}

const gotLock = SMOKE ? true : app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", function () {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });

  app.whenReady().then(function () {
    buildMenu();
    const win = createWindow();
    if (SMOKE) runSmoke(win);
    app.on("activate", function () {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on("window-all-closed", function () {
    if (process.platform !== "darwin" || SMOKE) app.quit();
  });
}
