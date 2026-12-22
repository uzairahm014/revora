# Revora — Completion Report (v1.3.1)

Date: 22 December 2026

This report says what is built, what is checked, and what is **not** built. Revora is honest about its limits: it is a complete, working, local-first revision product with no cloud backend. The parts of the full vision that need accounts, a cloud server, paid services or staff (AI tutor, payments, portals, community, analytics) are not built.

**v1.3.0 adds PC sync** at the owner's request: Revora data is kept in a folder on the owner's own PC, and the devices on the same Wi-Fi sync from it. No third-party service was signed up for — the owner declined the Supabase account for student accounts and cloud sync, so real student accounts and cloud sync remain **not built** (see section 3). **v1.3.1** makes PC sync load waiting data from the PC by itself when a quiz or exam closes, instead of asking for **Sync now** again.

---

## 1. What was built in v1.1.0, v1.1.1, v1.2.0, v1.3.0 and v1.3.1

All original Revora v1.0.2 features stay in place and still work: the 8,134-question bank (176 topics, 7 subjects, Years 7–11), Sprint, Blitz, Boss Battle, Exam Paper, Smart Practice, hints, marking, mastery, XP, levels, points, daily goal, day streak, daily quests, badges, sample league, preview rewards and Settings.

**v1.1.1 adds the Teacher Hub** (`#/teach`) — a local classroom toolbox with no account needed:

- **Worksheet maker:** printable worksheets, homework, mini quizzes and exit tickets built from the real Revora bank (year, subject, topic, mixed / multiple-choice / written style, 1–30 questions, optional answer key with explanations). Seeded selection keeps the preview, print preview and saved sheet identical; shuffle gives a new set; up to 30 saved sheets; print or save as PDF.
- **Lesson planner:** 14 fields (title, subject, class, duration, date, objectives, vocabulary, starter, main, differentiation, assessment, plenary, resources, homework), autosave, live summary, saved plan list, duplicate, delete and print/PDF.
- **Class tools:** class list (first names or initials only, up to 60, local only), fair random picker with no repeats, group maker, seating-plan shuffler and printable seating plan.
- **Class timer:** 1–20 minute presets, custom time, label, start/pause/reset, audio beep when time is up, continues across pages.
- **Rubric maker:** up to 12 criteria with marks and descriptors, live preview and total, up to 20 saved rubrics, printable marking sheet (not an official mark scheme).
- **Markbook:** assessments with title, date and total marks, class marks with live averages, percentages, colour bands, highest, lowest and pass count, CSV export and printable mark sheet.
- **Question explorer:** search and browse all 8,134 questions by year, subject, topic and key words, with answers and explanations (toggle answers).
- **Printables library (12):** Frayer model, KWL chart, Venn diagram, Cornell notes, exit tickets, revision mat, essay plan, weekly revision timetable, exam technique guide, questioning planner, practical write-up frame and peer feedback slips. Each opens a print preview and prints or saves as PDF.
- Mobile **More** sheet fix: choosing a study area from the sheet now closes it and opens the page.

**v1.2.0 adds Revision Guides and Backup & sync** (both local-first, no account needed):

- **Revision Guides** (`#/guides`):
  - A topic guide for all 176 topics built from the real question bank: key facts (all 2,647 fact pairs across 176 topics), a 6-question quick check with show/hide answers and explanations, shuffle, mastery for the topic, and buttons to start Sprint, Boss Battle, Exam Paper or Smart Practice on that topic.
  - A **key-term glossary** of 2,632 unique key terms: live search across terms and definitions, subject filter, term-first ranking, result counts, empty state and Open guide.
  - **Print revision sheet:** a printable (or PDF) sheet with key facts, test-yourself questions and an answer key page; clearly marked as Revora original practice, not an exam board paper.
  - Remembers the last year, subject, topic and tab on the device. Leaving the page hides quick-check answers again.
- **Backup & sync** (`#/backup`):
  - **Download backup file:** one JSON file with every `revora_*_v1` key (progress and XP, accessibility, notifications, flashcards, revision timetable, study tools, Advanced Learning, Teacher Hub, revision guide settings, backup history). In the iPhone app, a native share handler opens the iOS share sheet so the learner can save to Files, AirDrop or send the file.
  - **Copy backup text** as a fallback when downloads are blocked; falls back to the browser copy command if the clipboard API is refused.
  - **Restore:** file picker, validation, a plain summary of what the file holds, confirm dialog, then replace all Revora data on the device and reload. The old data is snapshotted first and put back if any write fails part-way, so a failed restore cannot leave the device empty.
  - Lists what is saved on the device, its size, and the last backup and restore times.
  - A cloud sync card states clearly that student accounts and sync are **not connected**; backup files are not encrypted and should be kept private.
  - This is manual transfer with a file, not live sync. Real accounts and automatic cloud sync are still not built (see section 3).
- Version bumped to **1.2.0** for web, desktop wrapper and iOS wrapper; `npm run check:all` now includes `check-guides.mjs` and `check-backup.mjs`.

**v1.3.0 adds PC sync** (an alternative to cloud accounts: the owner declined the Supabase sign-up and asked to sync to this PC's storage instead):

- **Sync server** (`scripts/sync-server.mjs`, `npm run sync`): a zero-dependency Node server that keeps Revora data in `sync-data/revora-sync.json` on the PC. Data from this PC only is served at `http://127.0.0.1:4174` with no code. `npm run sync -- --lan` lets other devices on the same Wi-Fi connect; it then requires a 6-digit pairing code (new each start, shown in the window) and locks out an address for 5 minutes after 20 wrong codes. It serves the web app itself too, so a phone or tablet can open the printed address and use Revora from there. Writes are atomic (temp file then rename); a corrupt sync file is set aside instead of crashing. Client clocks far in the future are clamped to five minutes ahead so one wrong clock cannot block later changes. The server only answers Revora's own pages (the app on this PC, the page it serves itself and the hosted site); other websites get 403, and server info does not reveal the file path. Options: `--lan`, `--port`, `--dir`, `--code`, `--help`.
- **PC sync card** (`assets/js/pcsync.js`, on the Backup & sync page above the cloud card): Connect, Sync now, Disconnect, an "automatic sync" switch, last sync time, sections and bytes on the PC, and the device count.
  - **First connect:** if only one side has Revora data, that copy is used. If both the device and the PC have data, the card shows a plain summary of each and asks which copy to keep (the other copy is replaced; a rollback snapshot is restored if applying fails part-way).
  - **After that:** each section's newest change wins (with a fixed device tie-break), deletions are passed on as markers so a deleted section does not come back from another device, and another device's changes load on the next app open (with automatic sync on), on **Sync now**, or as soon as a quiz or exam closes — never while a quiz or exam is open.
  - **Automatic sync** sends this device's changes to the PC a few seconds after they are made (push only, one request in flight at a time). Both the Backup page and the Study hub card say clearly that the connection is local and not encrypted.
  - A failed address change keeps the working connection; a wrong pairing code or an offline PC shows a plain message and keeps the local data.
  - Connection state is stored in `revora_pcsync_meta`, which is not part of backups and is not synced.
- Version bumped to **1.3.0** for web, desktop wrapper and iOS wrapper; service worker shell cache renamed `revora-shell-v3`; `sync-data/` is gitignored and left out of the source zip; `npm run check:all` now includes `check-pcsync.mjs`.

**v1.3.1 makes PC sync finish a load when a quiz or exam closes:**

- While a quiz or exam is open, PC sync still sends changes to the PC but never loads data from it. Pressing **Sync now** during a quiz or exam now says "New data is on the PC. It will load when the quiz or exam closes." instead of asking for **Sync now** again.
- When the quiz or exam closes (leave session, close the results card, **Back to topics** or Escape), the session tells PC sync that it closed. For a finished quiz or exam, the results stay on screen for as long as the learner needs them; the load starts when the results card is closed. PC sync then loads newer data from the PC, sends the quiz result in the same sync, reloads the page once if anything changed, and shows the reload message. If the quiz closes while a **Sync now** request is still running, that request and the close share one load, so the page reloads only once; a late reply never overwrites the newer sync state. PC sync applies and reloads only if no quiz or exam is open when the PC answers: if a new quiz starts while the PC is still answering, the data waits and loads when that quiz closes. When nothing is waiting, closing a quiz sends any new result to the PC without a reload.
- With automatic sync off, a load that **Sync now** asked for during a quiz or exam still completes when it closes; closing a quiz with nothing waiting does not start a sync. A closing quiz or exam with PC sync not loaded, not connected, or failing never stops the session from closing.
- The PC sync card note now says that, with automatic sync on, data from another device loads when you open Revora or close a quiz or exam, and that you can also press **Sync now**.
- Version bumped to **1.3.1** for web, desktop wrapper and iOS wrapper; service worker shell cache renamed `revora-shell-v4`.

### New student features (all working and saved on the device)

| Area | Route | What works |
| --- | --- | --- |
| Study hub shell | — | Registry (`assets/js/plus-core.js`) that adds sidebar links, bottom-nav **More** sheet, home **Study hub** tiles, a download strip for the apps, breadcrumb and page titles |
| Flashcards | `#/flashcards` | Topic decks (up to 40 cards) and manual decks/cards; Flip & rate, Multiple choice and Type modes; spaced repetition scheduling (Again / Hard / Good / Easy with learning steps, ease, due dates); daily queue; due, mastered, learning, retention, reviews today and streak stats; import/export; share as text; deck mastered notification |
| Revision timetable | `#/timetable` | Exam dates and confidence; weekly availability and session length; generator that builds a realistic plan around exams, weak topics and spaced review; today's tasks, weekly overview, exam countdowns; tick, start, delete, add custom tasks, clear, regenerate; notifications |
| Study tools | `#/tools` | Focus timer (15/3, 25/5, 45/10) with progress ring, pause/reset and focus history; Notes with autosave, search, subject tags, word count, read-aloud and delete; 43 formulas with search and categories; full 118-element periodic table with detail facts; 8-category unit converter; safe scientific calculator (DEG/RAD, functions, history, keypad) and quadratic solver with working |
| Advanced Learning | `#/advanced` | 5 pathways × 10 original challenge questions (50) with hints and worked solutions; briefing notes and an extension project per pathway; levels Advanced to University preparation; printable Revora Certificate of Completion at 8/10 or more, clearly marked as a Revora award and not an official qualification; notification on first pass |
| Accessibility & SEND | `#/access` | Light/Dark/System theme, accent colours, overlay colours; font size, line spacing, letter spacing, easy-read spacing, dyslexia-friendly font, high contrast, reduce clutter, reading ruler, simplify questions, distraction-reduced focus mode, break reminders, reduced motion; extra working time (+25% / +50%) for Boss and Exam Paper; read aloud with speed and voice test; speak your answer; keyboard guide; reset that leaves progress alone. Free for everyone |
| Notifications | Bell in top bar | In-app notification centre with unread badge, mark one read, mark all read, clear; reminder settings and time picker; automatic reminders for daily goal, flashcards due, exam countdowns (7/3/1/0 days), today's plan, streak protection, weekly report on Sunday evening; events pushed from flashcards, timetable, focus timer, Advanced Learning and achievements; optional browser notifications while the app is open |
| Teacher Hub (v1.1.1) | `#/teach` | 8 tabs: worksheet maker, lesson planner, class tools, class timer, rubric maker, markbook, question explorer and 12 printables — see above |
| Revision Guides (v1.2.0) | `#/guides` | 176 topic guides with key facts (2,647), a 6-question quick check with show/hide answers and explanations, shuffle, mastery, practice buttons (Sprint, Boss, Exam Paper, Smart Practice), printable revision sheet with answer key, and a 2,632-term glossary with search, subject filter and open-guide links |
| Backup & sync (v1.2.0) | `#/backup` | Lists saved data with counts and size; download a JSON backup of all Revora keys; copy backup text; restore with validation, summary and confirm; last backup and restore times; honest "not connected" cloud sync card |
| PC sync (v1.3.0, updated in v1.3.1) | `#/backup` → PC sync card | Connect to the PC sync server (`npm run sync`), first-connect choice when both sides have data, Sync now, auto push a few seconds after a change, automatic load from the PC when a quiz or exam closes, Disconnect (keeps local data), last sync time, sections/bytes on the PC and device count; pairing code for other devices with `--lan` |
| Session extras | — | Extra-time factor in Boss and Exam Paper timers (exam shows 18:45 with +25%); **Read aloud** button on every question; **Speak your answer** mic button on practice typed answers; **mock exam report** after an Exam Paper (marks, time used, topic breakdown, unanswered questions, weakest topic to revise first, next mock suggestion, one-click Sprint on the weakest topic) |

### Platform and packaging

- **Installable web app:** `manifest.webmanifest`, app icons (180–1024 px, maskable, `.ico`), Apple touch icon, theme colour and `sw.js` service worker (offline shell cache, notification click handling, push hook).
- **Windows desktop app:** Electron 45.8.2 wrapper in `desktop/` (secure BrowserWindow, bundled web app, single-instance lock, external links open in the system browser, menu with website link, headless `--smoke` mode) built with electron-builder as an NSIS installer **`Revora-Setup.exe`** (unsigned). Local build verified (122,145,900 bytes) and Electron smoke run passed.
- **macOS desktop app:** universal DMG **`Revora.dmg`** (unsigned), same wrapper, built only on a macOS GitHub Actions runner.
- **iPhone app:** SwiftUI + WKWebView wrapper in `ios/` (iOS 16+, XcodeGen, unsigned `xcodebuild`), packaged as **`Revora.ipa`** with the web app bundled, built only on a macOS GitHub Actions runner. The IPA is unsigned and must be sideloaded (AltStore, Sideloadly).
- **GitHub Actions:** `.github/workflows/desktop.yml` (Windows EXE + macOS DMG) and `.github/workflows/ios.yml` (IPA). Both publish to the rolling pre-release **`app-latest`** on `uzairahm014/revora`, so these links stay current:
  - `https://github.com/uzairahm014/revora/releases/download/app-latest/Revora-Setup.exe`
  - `https://github.com/uzairahm014/revora/releases/download/app-latest/Revora.dmg`
  - `https://github.com/uzairahm014/revora/releases/download/app-latest/Revora.ipa`
- **Clean web address:** the Vercel project `revora` is served at **https://revora-learn.vercel.app** (no "puce" in the name). The old `revora-puce.vercel.app` address points to the same project.
- **Desktop app website link** updated to `https://revora-learn.vercel.app`.
- **Audit note:** the source repository for Revora is this workspace's `revora/` folder. It was not a clone of an existing public repo (the earlier Vercel alias `revora-app.vercel.app` belonged to another account). The app content is original and lives in `revora/`.

---

## 2. What was checked

- `node --check` on every JavaScript file (web, service worker, desktop, module checks): pass.
- `npm run check:all` (`scripts/validate-bank.mjs`, `check-scoring.mjs`, `check-access.mjs`, `check-flashcards.mjs`, `check-plan.mjs`, `check-toolkit.mjs`, `check-advanced.mjs`, `check-teach.mjs`, `check-guides.mjs`, `check-backup.mjs`, `check-pcsync.mjs`): all pass — 8,134 questions, 176 topics, 7 subjects; 68 accessibility checks, 75 flashcard checks, 162 timetable checks, 184 toolkit checks, 156 Advanced Learning checks, 226 Teacher Hub checks, 101 Revision Guides checks, 92 Backup & sync checks, 258 PC sync checks, all scoring rules.
- PC sync checks (`check-pcsync.mjs`, 258 checks): server unit tests (merge, newest wins, tombstones, tie-break, far-future timestamp clamp to 5 minutes, store load/save, corrupt file, allowed keys, body limits, pairing code compare, CLI arguments); real HTTP tests (info without the file path, sync, preflight and requests only for allowed origins with 403 for other websites, static files, blocked paths such as `../` and `sync-data`, 413 over 6 MB, the pairing-code gate with `requireCode` including the 429 lockout after 20 wrong codes, persistence across a restart); client unit tests (change tracker, including no sync settings on a device that never used PC sync, first-connect plan, rollback on a failed apply, card rendering for not connected / connected / choice / error states, settings-save failure warning); and client-to-server flows through a fake browser storage (push, pull, conflict, newest-wins, tombstones, reconnect, offline, boot sync, wrong code, first-connect choice). v1.3.1 adds checks that `session.js` tells PC sync exactly once when an open quiz or exam closes (and still closes if that hook throws or is missing), that closing a quiz loads waiting data from the PC and reloads by itself, that closing does nothing while another session is open or PC sync is not connected, that a new quiz result is pushed on close without a reload, and that with automatic sync off a load asked for by **Sync now** during a quiz completes on close while a quiet close does not sync. It also checks that closing a quiz while **Sync now** is still in flight shares one load and reloads once (the late reply does not overwrite newer sync state), and that a load finishing after a new quiz has started changes nothing and loads when that quiz closes. The pairing-code gate is tested on loopback with `requireCode`; binding a non-loopback interface and the LAN code gate were checked once by hand with direct requests on a LAN address, not from a second device.
- PC sync browser checks (headless Chrome 390 px and 1280 px against the real sync server): the Backup page shows the PC sync card above the cloud card with its CSS and JS; Connect from the app on the PC (no code) saves data to the sync file; Sync now pulls newer data and reloads; auto sync sends a change after the delay; a second device saves to the same file (Devices 2); a fresh device that opens the PC sync address has that address prefilled, loads the PC's data on Connect and shows Connected; both copies open the choice card when both have data; reload keeps the connection and the synced progress; Disconnect stops syncing but keeps the data on the device; zero console errors; no horizontal overflow at 390 px on the connect, connected and choice cards. v1.3.1 browser checks (13 of 13 passed, two browser profiles on one real sync server): newer data pushed by profile B (555 XP, then 640 XP) loads on profile A by itself when A presses **Sync now** during a quiz (toast says it will load when the quiz or exam closes; data stays at the old value until then) and then closes the quiz with its X button, and when A closes an exam with Escape (after that close the page reloads once, shows the newer XP, stays connected, has no remote data waiting and does not reload again); no horizontal overflow at 390 px on the Backup page and zero console errors in both profiles.
- Revision Guides browser testing (local server, 1280 px and 390 px wide): initial guide (Number sense & place value, 13 facts, 6 questions, answers hidden), year/subject/topic pickers, quick check shuffle changes the questions and hides answers again, show/hide answers, print preview with sheet facts/questions/answer key and the print dialog called once, all four practice buttons pass the correct session options, glossary search “photosynthesis” (10 of 10 matches, focus kept), subject filter empty state, clear search, “fraction” in Maths (19 matches), Open guide jumps to the right topic, home Study hub tiles (8), mobile More sheet opens, navigates and closes, zero console errors, no horizontal overflow at 390 px on both tabs and the open print preview.
- Backup & sync browser testing: page lists 8 saved sections and size; Download builds `revora-backup-2026-12-21.json` with 8 valid sections and records the last backup time; invalid file shows an error message and opens no confirm dialog; valid file opens the confirm dialog with a plain summary; confirming restores the earlier progress and guide selection, updates the last restore time, reloads the page and leaves zero console errors; no horizontal overflow at 390 px. Node checks also cover a failed restore that rolls back to the old data, the restore confirm flow through the file picker, the iPhone share bridge, and the copy fallback.
- Backups and the same data can be verified by eye: the restored state showed the backup's guide (Maths · Year 9 · Indices, surds & standard form) and cleared a name changed after the backup.
- Teacher Hub browser testing in Chromium (desktop and 390 px wide): worksheet maker (all controls, preview, seeded print preview and saved sheet, shuffle, print), lesson planner (create, autosave, duplicate, delete, print), class tools (add, duplicate guard, picker to exhaustion, reset, groups, seating and print), timer (saved start time, presets, custom, label, start/pause/reset), rubric maker (criteria, live preview, save, reopen, print), markbook (rename, total, live stats and bands, CSV, print, delete), question explorer (live search, counts, filters, hide answers), printables (all 12, view and print preview), home Study hub tile, mobile More sheet, zero console errors, no horizontal overflow on any of the 8 tabs at 390 px.
- Browser testing in Chromium on the local server at 1280 px and 390 px wide: every route renders with zero console errors and no horizontal overflow at 390 px; flashcards (create topic deck, reveal, rate, back); timetable (add exam, generate 14-task plan, tick task, start Sprint from task); tools (focus timer, notes autosave, formula search, 118 elements, converter, calculator, quadratic solver); Advanced Learning (open pathway, start quiz, answer, worked solution, next, back); accessibility (theme, accent, font size, every toggle, prefs kept after reload, extra time gives 18:45 on the exam timer, read-aloud button appears, mic button appears on practice typed questions); notifications (reminders fired automatically, badge, panel list, mark one read and navigate, mark all read, settings toggle and time change, reset clears items but keeps prefs); Exam Paper with extra time, finish confirmation, mock exam report and Sprint recommendation button.
- Reset flow: progress, flashcards, timetable and notifications clear; reminder preferences and accessibility preferences stay.
- Electron smoke test and Windows installer build (local, before cleaning build output).

- Release verification for **v1.1.1** (commit `50067d3`): both GitHub Actions runs succeeded (desktop: Windows EXE, macOS DMG, publish; iPhone: IPA, publish). Assets downloaded and checked: `Revora-Setup.exe` (PE32 NSIS installer, 122,222,366 bytes), `Revora.dmg` (Apple DMG v4 with `koly` trailer, 224,242,777 bytes) and `Revora.ipa` (IPA zip, 850,028 bytes, `Payload/Revora.app/Web/index.html` with `?v=1.1.1`, `Web/assets/js/teach.js` with the timer/plan fixes, `Info.plist`). Both desktop archives were unpacked and the bundled `app.asar` was checked: 54 files including `teach.js` with the timer and plan fixes. All three release links returned HTTP 200.
- Release verification for **v1.2.0** (commit `a4c8c56`): the desktop workflow succeeded (Windows EXE, macOS DMG, publish) and the iPhone workflow succeeded on re-run (the first attempt was cancelled by the runner while still queued, with no steps run, and was re-run without code changes). Assets in `app-latest`: `Revora-Setup.exe` (122,234,442 bytes), `Revora.dmg` (224,246,232 bytes) and `Revora.ipa` (879,439 bytes, updated 22:04 UTC). The IPA was downloaded and unpacked: it contains `Web/index.html` with `?v=1.2.0`, `Web/assets/js/backup.js` and `Web/assets/js/guides.js` with the same SHA-256 as the workspace files (including the `revoraSave` share bridge and the restore rollback), and the app binary includes the native share sheet code (`UIActivityViewController`, `userContentController`). The EXE and DMG were not unpacked for this release; the desktop workflow run reported success.

- Release verification for **v1.3.0** (commit `6311ef3`): both GitHub Actions runs succeeded (desktop: Windows EXE, macOS DMG, publish; iPhone: IPA, publish). The web deploy to Vercel (https://revora-learn.vercel.app) was checked with cache-busting requests: `index.html`, `sw.js`, `assets/js/pcsync.js`, `assets/css/pcsync.css` and `assets/js/backup.js` have the same SHA-256 as the workspace files; the page has 41 `?v=1.3.0` asset links, the service worker cache is `revora-shell-v3`, the hosted page has no PC sync server marker, and `/api/sync/info` returns 404 on the hosted site (the sync server only runs on the PC). Assets in `app-latest`: `Revora-Setup.exe` (122,244,626 bytes, updated 10:44 UTC), `Revora.dmg` (224,281,981 bytes, updated 10:44 UTC) and `Revora.ipa` (893,335 bytes, updated 10:38 UTC). The IPA was downloaded and unpacked: `Payload/Revora.app/Web/index.html` has 41 `?v=1.3.0` links and no `?v=1.2.0` links, and `Web/assets/js/pcsync.js`, `Web/assets/css/pcsync.css`, `Web/assets/js/backup.js` and `Web/sw.js` have the same SHA-256 as the workspace files. The EXE was downloaded and checked as a PE32 installer with the Nullsoft marker; the DMG was downloaded and checked for the `koly` trailer; neither desktop archive was unpacked.

- Release verification for **v1.3.1** (commit `0ea823d`): the desktop workflow run `51058565385` succeeded (Windows EXE, macOS DMG, publish). The iPhone workflow run `51058565369` was cancelled twice while still queued for a macOS runner before any step ran, and succeeded on the third attempt with no code changes (iPhone IPA, publish). The web deploy to Vercel (https://revora-learn.vercel.app) was checked with cache-busting requests: `index.html`, `sw.js`, `assets/js/pcsync.js` and `assets/js/session.js` have the same SHA-256 as the workspace files; the page has 41 `?v=1.3.1` asset links and no `?v=1.3.0` links, the service worker cache is `revora-shell-v4`, the hosted page has no PC sync server marker, `/api/sync/info` returns 404 on the hosted site, and the `revora-puce.vercel.app` alias serves the same `pcsync.js` (same SHA-256). Assets in `app-latest`: `Revora-Setup.exe` (122,245,183 bytes, updated 12:45 UTC), `Revora.dmg` (224,289,017 bytes, updated 12:46 UTC) and `Revora.ipa` (893,994 bytes, updated 13:06 UTC). The IPA was downloaded and unpacked: `Payload/Revora.app/Web/index.html` has 41 `?v=1.3.1` links and no `?v=1.3.0` links, `Web/assets/js/pcsync.js`, `Web/assets/js/session.js` and `Web/sw.js` have the same SHA-256 as the workspace files, and `Info.plist` reports version 1.3.1. The EXE was downloaded and checked as a PE32 installer with the Nullsoft marker; the DMG was downloaded and checked for the `koly` trailer; neither desktop archive was unpacked.

**Not checked:** the desktop apps and IPA were not installed or opened on real Windows, macOS or iOS devices (the builds are unsigned), so the new iPhone share sheet for backups has been compiled by the iPhone workflow but not opened on a real iPhone. No real iPhone, iPad, Mac, screen reader or physical microphone was tested. The Windows installer was built but not installed on a clean machine. System browser notifications were not tested because permission was denied in the test browser. PC sync was not tried between two physical devices on a real Wi-Fi network: the second device in the browser checks was a separate browser profile on the same PC, the real-server Node checks used a fake browser storage, and `--lan` (binding all interfaces, pairing code, lockout) was checked once with direct requests on the LAN interface. The Windows Firewall prompt for Node.js was not exercised.

---

## 3. What is NOT built (honest list)

The master prompt also asked for the items below. They are **not implemented**. Nothing here is faked or shown as working in the app.

### Needs accounts, a server and a database
- Student registration, login, secure sessions, email verification, password reset.
- Cloud sync across devices, server-side backup and recovery, account deletion with a server, and account data export. (A manual **Backup & sync** page with JSON download/copy/restore exists in v1.2.0, and **PC sync** in v1.3.0 keeps a copy in a folder on the owner's own PC and syncs devices on the same Wi-Fi from it — without accounts, encryption or a cloud service.)
- PostgreSQL/Supabase database, migrations, row-level security, audit logs.
- Real user profiles, age assurance, parental consent and consent records.
- School, teacher and parent accounts and secure linking.

### Needs third-party paid services and owner approval
- **AI tutor** (explanations, marking written answers, homework help, teaching personalities, question generation, document upload and AI processing of PDF/DOCX/images). Needs a server-side LLM API key and budget; keys must never be in frontend code. Not connected.
- **Payments and subscriptions** (Revora Plus £3.99, Premium £6.99, Family, School; Stripe checkout, webhooks, entitlements, invoices, refunds, failed payments, trials). Not connected. All current features are free; nothing is gated by a frontend flag.
- **Email notifications** (daily digests, receipts, security alerts).
- **Error monitoring, product analytics, push notification service.**

### Not built (product scope)
- Teacher portal, school admin portal, parent portal, class analytics, homework and submissions. (The Teacher Hub is a local toolbox stored on one device: it has no teacher accounts, student logins, secure invitations, class sync, homework submission, school reporting or school admin.)
- Community: study groups, shared study rooms, class leaderboards, moderation, reporting, blocking.
- Admin dashboard: user management, question import, content review, rewards inventory and redemption approval, feature flags, revenue dashboard.
- Business analytics (registrations, DAU/WAU/MAU, MRR, ARR, churn, conversion).
- Real rewards fulfilment (voucher partners, gift cards). Rewards remain a clearly labelled preview.
- Expanded curriculum: KS2/primary courses, separate GCSE subject list beyond the 7 existing subjects, A-level, AS-level, BTEC, T-level, university catalogue, multiple exam boards and specifications. Existing content is Years 7–11 for 7 subjects, not board-specific.
- Extra question types beyond multiple choice and typed answer (multiple select, matching, ordering, essays, essay planning, listening, diagram labelling, etc.) and AI-assisted marking of extended writing.
- Extra study tools: mind maps, graphing calculator, dictionary, thesaurus, citation helper, essay planner, PDF viewer, document uploader, image-to-notes, revision checklist, study journal, vocabulary trainer, pronunciation practice.
- SEO landing pages, referral system, ambassador programme, school partnerships, marketing site, legal pages (terms, privacy notice, cookie controls, age assurance).
- Real-time adaptive engine beyond the existing Smart Practice mix and timetable weighting; predicted grades are not produced.

### Why these were not built
- Revora runs with no backend, no secrets and no recurring cost. Connecting paid services without the owner's approval would break rule 15 of the brief.
- Building real accounts, payments and portals properly needs a service choice, an owner account with billing (for example Supabase, Stripe and an AI provider), legal review for under-18 users, and server-side testing that cannot be done honestly on a static site alone. The owner declined a Supabase account (21 December 2026) and chose PC sync to the owner's PC instead, so no cloud service has been signed up for.

---

## 4. Suggested next steps (in order)

1. **Student accounts and cloud sync (not started — declined by the owner):** PC sync (v1.3.0) met the owner's request to sync to this PC's storage. Real student accounts and cloud sync across the internet are not built. The earlier recommendation was **Supabase** (Auth + Postgres with row-level security), Free plan $0 (2 active projects, 500 MB database, 50,000 monthly active users, 1 GB storage, 5 GB egress; pauses after 7 days of low activity; no backups) or from $25/month for Pro, plus a custom email sender such as **Resend** ($0 for 3,000 emails/month) and a domain the owner controls. This needs the owner's account, approval, a domain and UK GDPR/children's privacy review, and the owner declined it on 21 December 2026. PC sync is the current sync option: it has no accounts, no passwords and no encryption, and works on one PC and the devices on its Wi-Fi.
2. **AI tutor:** add a server function (Vercel Function or Supabase Edge Function) that calls an AI provider with the key stored server-side, with per-user usage limits and clear "AI practice, not an official grade" wording. Requires owner approval for API cost.
3. **Subscriptions:** connect Stripe Checkout, webhooks and entitlement checks on the server; gate only the advertised paid features; never gate accessibility features.
4. **Teacher/parent portals and admin:** build on the same database with role-based permissions.
5. **Code signing:** buy an Apple Developer account ($99/year, check current price) and a Windows code-signing certificate, then add the secrets to GitHub Actions to sign the IPA, DMG and EXE.
6. **Real rewards:** replace the preview voucher path with a server-side ledger and a fulfilment provider; add fraud limits and terms.

---

## 5. How to run, check, deploy and build

```bash
cd revora
npm start                 # local web app at http://127.0.0.1:4173
npm run sync              # PC sync server at http://127.0.0.1:4174 (add -- --lan for other devices)
npm run check:all         # all logic checks
```

PC sync data is stored in `revora/sync-data/revora-sync.json` on the PC. The folder is gitignored and is not part of the source zip. The file is not encrypted.

Deploy the web app (Vercel project `revora`, already linked in `.vercel/`):

```bash
npx --yes vercel@latest deploy --prod --yes
```

Build apps through GitHub Actions: push to `main` in `uzairahm014/revora`, or run the **Build Revora desktop apps** and **Build Revora iPhone app** workflows from the Actions tab. Outputs go to the `app-latest` pre-release.

Local desktop build: see the Quick start section of `README.md`.
Local iPhone build: see `ios/README.md`.
