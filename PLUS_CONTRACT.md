# Revora Plus module contract (developer notes)

Revora's core (question bank, scoring, sessions, rewards, original 4 views) is frozen.
New features plug in through small classic scripts loaded before `app.js`. This keeps
every module independent and keeps the core score logic safe.

## Rules for every module

- One IIFE per file: `(function () { "use strict"; ... })();`. No ES modules, no bundler, no npm dependencies in the browser, no network requests at runtime.
- Do **not** edit core files: `index.html`, `app.js`, `views.js`, `session.js`, `state.js`, `ui.js`, `styles.css`, `icons.js`, `rewards-data.js`, `serve.mjs`, the bank files, or another module's files. The lead agent wires `index.html` and core hooks.
- Escape every user-supplied string with `window.RevoraUI.esc(...)`. Never build HTML from unescaped input.
- No inline `onclick=` attributes. Use `data-action="..."` (handled by your registered actions) or `addEventListener` inside `onAfterRender`.
- Use the shared CSS variables so light/dark themes work: `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--muted)`, `var(--line)`, `var(--line-strong)`, `var(--lime)`, `var(--coral)`, `var(--sky)`, `var(--amber)`, `var(--mint)`, `var(--lilac)`, `var(--rose)`, `var(--red)`, `var(--green)`, `var(--font-display)`, `var(--font-body)`, `var(--r-lg)`, `var(--r-md)`, `var(--r-sm)`, `var(--shadow)`. Avoid hard-coded white card backgrounds or black text; use the variables.
- CSS lives in **your own** stylesheet, loaded after `styles.css` and `access.css`. Prefix every class (`.fc-`, `.pl-`, `.tk-`, `.adv-`, `.pk-`) so nothing collides. Responsive down to 360 px wide.
- Storage: one localStorage key per module (`revora_flashcards_v1`, `revora_plan_v1`, `revora_tools_v1`, `revora_advanced_v1`). Wrap `getItem`/`setItem` in try/catch and fall back to an in-memory object. Clear your progress key in a `RevoraPlus.onReset` handler (keep accessibility/theme preferences).
- Timers/intervals: never leak. Check that your root element (e.g. `document.getElementById("fc-root")`) still exists inside the callback; stop intervals when it is gone. A Pomodoro timer may keep running across views using an absolute end timestamp.
- Notifications: on a real, notable event call `window.RevoraNotify.push({ id, kind, title, body, route })` (guard with `if (window.RevoraNotify)`). `id` should be stable/deduped where the event happens once (e.g. `"fc-deck-mastered-" + deck.id`, `"pl-exam-" + ...`).
- Do not use browser/preview tools (the lead agent tests the UI). Do test your pure logic in Node with `scripts/check-<module>.mjs` and run `node --check` on every JS file you write.
- Never claim something works if it does not. No placeholder buttons. If a browser API is missing (speech, notifications, clipboard), show an honest message or hide the control.

## Registry: `window.RevoraPlus` (`assets/js/plus-core.js`, loaded first)

```js
RevoraPlus.registerView(route, title, renderFn);   // renderFn(params) -> HTML string for #view
RevoraPlus.registerActions({ "my-action": fn });   // fn(dataset, element, event); click delegation on [data-action]
RevoraPlus.registerNav([{ route, label, icon, desc }]); // icon = RevoraIcons name
RevoraPlus.onBoot(fn);         // fn(app) once at startup
RevoraPlus.onApply(fn);        // fn(appState, app) on startup and whenever settings change
RevoraPlus.onAfterRender(fn);  // fn(routeName, app) after each view render
RevoraPlus.onReset(fn);        // fn(app) when the learner resets progress
RevoraPlus.onChrome(fn);       // fn(routeName, app) after the topbar/sidebar re-render
RevoraPlus.safe(fn, fallback)  // helper: run fn in try/catch, return fallback on error
```

The lead agent has wired `app.js` so that:

- hash routes matching a registered view render in `#view` (document title from `title`);
- sidebar gets your nav items; bottom nav gets a "More" sheet; home gets a "Study hub" strip;
- clicking any `[data-action]` that no core handler owns calls `RevoraPlus.actions[action](element.dataset, element, event)`;
- `RevoraApp.go(route)`, `RevoraApp.refresh()`, `RevoraApp.state`, `RevoraApp.applySettings()` work as before.

You may add `document.addEventListener("input" | "change" | "submit" | "keydown", ...)` inside your IIFE, but only react to elements inside your own root (or owned IDs) and never call `preventDefault()` globally.

## Existing globals you can use

- `RevoraBank`: `build()` already ran. `topics` (each `{ key, id, subject, subjectName, year, name, unit, blurb, count, questions[] }`), `getTopics(year, subjectId)`, `getTopic(year, subjectId, topicId)`, `subjectOrder`, `subjects[sid] = { id, name, blurb, theme, icon }`, `stats`, `years`. A question is `{ id, type: "mcq" | "input", q, options?, correct?, answer?, accept?, numeric?, tolerance?, why, diff, subject, subjectName, year, topicId, topicName, source? }`.
- `RevoraState`: `loadState()`, `saveState(state)`, `YEARS`, `YEAR_INFO`, `MODES`, `THEMES`, `correctAnswerText(q)`, `gradeQuestion(q, response)`, `normTight(v)`, `normText(v)`, `parseNumeric(v)`, `isResponseEmpty(q, r)`, `masteryForTopic(state, topic)`, `topicStats(state, topic)`, `topicStatus(state, topic)`, `subjectStats(state, year, sid)`, `overallStats(state)`, `last7(state)`, `weeklyXp(state)`, `dailyGoal(state)`, `league(state)`, `todayKey()`, `dateKey(d)`, `fromKey(key)`, `addDays(key, n)`, `prettyDate(key)`, `levelInfo(xp)`.
- `RevoraUI`: `$`, `$$`, `esc`, `icon(name, size, cls)`, `fmt`, `plural(n, one, many)`, `toast(msg, opts)`, `openModal(opts)`, `closeModal()`, `isModalOpen()`, `confirmDialog(opts)`, `sound(kind)`, `confetti()`, `lockScroll(bool)`, `copy?` (use `RevoraApp.copyCode(text)` for clipboard), `reducedMotion()`. Modal opts: `{ className, label, html, dismissible, onMount(dialog), onClose }`.
- `RevoraNotify.push({ id, kind, title, body, route })` — in-app + system notification (if the learner enabled them).
- `RevoraPrefs` (from `prefs.js`): `get()` returns `{ theme, accent, fontScale, easyRead, dyslexia, lineSpacing, letterSpacing, ruler, overlay, highContrast, reduceClutter, extraTime, simplify, tts, stt, focusMode, breakReminders, readingSpeed }`; `extraTimeFactor()`; `speak(text)`; `stopSpeaking()`.
- `RevoraApp.copyCode(text)`, `RevoraApp.go(route)`, `RevoraApp.refresh()`.
- `RevoraSession.start({ mode, smart, year, subject, topicId })` starts a real quiz session.
- Icons available in `RevoraIcons.get(name, size)`: logo, spark, star, play, heart-fill, home, book, gift, chart, chartLine, sliders, flame, coin, bolt, heart, clock, check, x, arrow-right, arrow-left, arrow-up-right, arrow-up, layers, chevron-down, chevron-right, lock, trophy, target, sparkles, flag, rotate, info, copy, user, volume, volume-off, calendar, crown, search, menu, edit, trash, shuffle, timer, compass, medal, bookOpen, maths, english, science, history, geography, computing, french, bell, mic, download, clipboard, grid, sun, moon, monitor, table, calculator, scale. Unknown names return "".

## Look and feel

Match the existing Revora views (`views.js` + `styles.css`): wrap your view in
`<div class="page page-<name>" id="<prefix>-root">`, with a
`<div class="page-head"><div><span class="kicker">…</span><h1>…</h1><p>…</p></div><div class="head-stat">…</div></div>`
header, then white `.panel`-like cards (your own prefixed class: `background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-lg); box-shadow: var(--shadow); padding: 22–26px;`).
Headings use `font-family: var(--font-display); letter-spacing: -0.02em;`. Buttons use the existing classes `btn btn-primary`, `btn btn-outline`, `btn btn-ghost`, `btn btn-danger-ghost`, `btn-sm`, `btn-lg`, `btn-block`, plus `icon-btn` for icon-only buttons. Pills: `pill`. Empty states: `empty-state` + `empty-ic`. Keep copy short, warm and honest (UK English).

## Delivery checklist for each module

1. Your JS file(s) + your CSS file (all inside existing folders: `assets/js/`, `assets/css/`).
2. `scripts/check-<module>.mjs` (Node, no deps) that loads your JS with minimal `window`/`document`/`localStorage` stubs and tests the pure logic; export pure helpers on `window.Revora<Module>._test = { ... }`.
3. `node --check` passes on every JS file.
4. Final report: files created, global API, actions/routes registered, test command + result, anything not finished or risky.
