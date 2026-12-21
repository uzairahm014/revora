#!/usr/bin/env node
/* Copy the Revora web app into desktop/app and stage icons for electron-builder.
   Usage (from desktop/): node scripts/prepare-app.mjs */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const desktopDir = path.resolve(here, "..");
const appRoot = path.resolve(desktopDir, "..");
const outApp = path.join(desktopDir, "app");
const buildDir = path.join(desktopDir, "build");
const runtimeDir = path.join(desktopDir, "runtime");

function fail(message) {
  console.error("prepare-app: " + message);
  process.exit(1);
}
function must(rel) {
  const full = path.join(appRoot, rel);
  if (!fs.existsSync(full)) fail("missing required file: " + full);
  return full;
}
function walk(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walk(full));
    else files.push(full);
  }
  return files;
}

const indexHtml = must("index.html");
const assetsDir = must("assets");
const iconPng1024 = must("assets/icons/icon-1024.png");
const iconPng512 = must("assets/icons/icon-512.png");
const iconIco = must("assets/icons/icon.ico");
for (const rel of [
  "assets/js/app.js",
  "assets/js/state.js",
  "assets/js/bank-core.js",
  "assets/js/session.js",
  "assets/css/styles.css"
]) must(rel);

/* Fresh copy of the web app (index.html + assets) inside desktop/app. */
fs.rmSync(outApp, { recursive: true, force: true });
fs.mkdirSync(outApp, { recursive: true });
fs.copyFileSync(indexHtml, path.join(outApp, "index.html"));
fs.cpSync(assetsDir, path.join(outApp, "assets"), { recursive: true });
for (const extra of ["manifest.webmanifest", "sw.js"]) {
  const src = path.join(appRoot, extra);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(outApp, extra));
}

/* Icons: build/ for electron-builder, runtime/ for the BrowserWindow icon. */
fs.rmSync(buildDir, { recursive: true, force: true });
fs.rmSync(runtimeDir, { recursive: true, force: true });
fs.mkdirSync(buildDir, { recursive: true });
fs.mkdirSync(runtimeDir, { recursive: true });
fs.copyFileSync(iconPng1024, path.join(buildDir, "icon.png"));
fs.copyFileSync(iconIco, path.join(buildDir, "icon.ico"));
fs.copyFileSync(iconPng512, path.join(runtimeDir, "icon.png"));
fs.copyFileSync(iconIco, path.join(runtimeDir, "icon.ico"));

const files = walk(outApp);
const bytes = files.reduce((total, file) => total + fs.statSync(file).size, 0);
console.log("prepare-app: copied " + files.length + " files (" + (bytes / 1024 / 1024).toFixed(2) + " MB) into desktop/app");
console.log("prepare-app: staged build/icon.png, build/icon.ico, runtime/icon.png, runtime/icon.ico");
