# Revora

**Learn smarter. Remember longer. Achieve more.** A gamified revision platform for England-style Years 7–11 with 8,134 questions across 7 subjects, game modes, revision guides with a key-term glossary, flashcards with spaced repetition, a revision timetable, study tools, Advanced Learning challenges, accessibility and SEND support, notifications, backup files, PC sync to a folder on your own PC, and a Teacher Hub with classroom tools and printable teaching resources.

Live web app: **https://revora-learn.vercel.app**

Revora is a self-contained static web app. It needs no build step, no dependencies and no account. Open it through the included local server (or directly from `index.html`) and start revising. It also ships as an installable web app (PWA), a Windows desktop app, a macOS app and an unsigned iPhone app built by GitHub Actions.

> **Prototype notice:** question content follows England-style KS3 and GCSE topics but is not endorsed by any exam board and is not tied to a specific specification. Rewards are a preview catalogue: points and sample voucher codes work in the app, but real voucher codes and payouts are **not connected**. Accounts, cloud sync, AI tutoring, payments, teacher/parent/admin portals and community features are **not built** (the Teacher Hub is a local classroom toolbox with no accounts or class sync). **Backup & sync** moves data between devices with a file, and **PC sync** (new in v1.3) keeps your data in a folder on your own PC and syncs devices on the same Wi-Fi from it — there are no cloud accounts and no sign-up — see [COMPLETION_REPORT.md](COMPLETION_REPORT.md) for the full, honest list.

---

## Quick start

Requirements: Node.js 16+ (only for the optional static server). Any modern browser works.

```bash
cd revora
node serve.mjs          # or: npm start
```

Open **http://127.0.0.1:4173**.

Options:

- Choose another port: `node serve.mjs 8080` (or set `PORT`).
- No server: double-click `index.html`. Revora uses classic scripts and relative asset paths so it runs from `file://` as well.
- Run every logic check: `npm run check:all`.
- Validate the question bank: `node scripts/validate-bank.mjs` (or `npm run validate`).
- Check the scoring rules: `node scripts/check-scoring.mjs` (or `npm run check`).

The server binds to `127.0.0.1` only and sends `Cache-Control: no-store`.

### Sync with your PC — new in v1.3 (no account)

```bash
cd revora
npm run sync              # this PC only: http://127.0.0.1:4174
npm run sync -- --lan     # also other devices on the same Wi-Fi (pairing code shown in the window)
```

Keep the sync window open while Revora syncs. In Revora, open **Backup & sync → PC sync → Connect**.

- **On this PC:** open Revora at http://127.0.0.1:4173 (`npm start`), open Backup & sync and press **Connect**. No pairing code is needed on the PC itself.
- **Other devices on the same Wi-Fi:** start with `npm run sync -- --lan`, open the address shown in the sync window on that device (for example `http://192.168.1.20:4174`), type the 6-digit pairing code, then press **Connect**.
- Data is kept in `sync-data/revora-sync.json` on this PC (created on the first sync). The file is not encrypted, is not included in backup files and is left out of the source zip.
- Options: `--port <number>`, `--dir <folder>`, `--code <code>` (fixed pairing code), `--help`. The pairing code is new each time the server starts.
- On Windows, the first `--lan` start may show a Windows Firewall prompt for Node.js. Allow it on private networks, or other devices cannot connect.
- No account, no cloud service and nothing sent to the internet.

---

## Download the apps

The GitHub Actions workflows in `.github/workflows/` build the apps from `main` and publish them to the rolling pre-release **`app-latest`**:

| App | Platform | Download | Notes |
| --- | --- | --- | --- |
| Windows installer | Windows 10/11 x64 | [Revora-Setup.exe](https://github.com/uzairahm014/revora/releases/download/app-latest/Revora-Setup.exe) | NSIS installer, unsigned |
| macOS disk image | macOS (Intel + Apple silicon) | [Revora.dmg](https://github.com/uzairahm014/revora/releases/download/app-latest/Revora.dmg) | Universal build, unsigned |
| iPhone package | iOS 16+ | [Revora.ipa](https://github.com/uzairahm014/revora/releases/download/app-latest/Revora.ipa) | Unsigned; sideload with AltStore or Sideloadly |

The web app at https://revora-learn.vercel.app can also be installed: use **Install app** in Chrome or Edge, or **Add to Home Screen** in Safari on iPhone or iPad.

The desktop and iPhone apps bundle the same web app. They store progress on the device. They need no internet connection after install.

Unsigned builds show a warning the first time they open:

- **Windows:** click **More info → Run anyway** in the SmartScreen prompt.
- **macOS:** right-click the app and choose **Open**, or allow it in **System Settings → Privacy & Security**.
- **iPhone:** the IPA needs your own signing through a sideloading tool. Free Apple ID signing expires after 7 days.

Build the desktop app locally (from `revora/desktop`):

```bash
npm ci
node node_modules/electron/install.js
npm start          # run the app
npm run smoke      # headless load check
npm run dist:win   # Windows installer (on Windows)
npm run dist:mac   # macOS DMG (on macOS)
```

Build the iPhone app locally (on a Mac, from `revora/`): see [ios/README.md](ios/README.md).

---

## What is inside

### The question bank

Built deterministically in the browser at load time from 8 classic script files.

| Subject | Questions | Topics |
| --- | ---: | ---: |
| Maths | 1,415 | 25 |
| English | 1,054 | 25 |
| Science | 1,115 | 26 |
| History | 1,268 | 25 |
| Geography | 1,259 | 25 |
| Computer Science | 1,083 | 25 |
| French | 940 | 25 |
| **Total** | **8,134** | **176** |

- **Years:** 7, 8, 9, 10, 11 — 5 topics per subject per year (Science has 26 topics in total).
- **By type:** 7,094 multiple-choice and 1,040 typed-answer questions.
- **By difficulty:** 1,785 Foundation, 4,770 Core, 1,579 Stretch.
- **By source:** 5,294 retrieval questions from curated fact pairs, 1,318 authored exam-style multiple-choice questions, and 1,522 procedurally generated questions from 95 seeded generators.
- **Coverage includes:** number, algebra, geometry and statistics; Macbeth, A Christmas Carol, An Inspector Calls, Power & Conflict poetry and language analysis; biology, chemistry and physics; Medicine through Time, Weimar & Nazi Germany, Elizabethan England, the American West and Norman England; UK physical landscapes, hazards, ecosystems and fieldwork; CPU architecture, memory, networks, security, data representation and programming; French core vocabulary, grammar and transactional phrases.

Typed answers are marked kindly: case, punctuation at the end, most punctuation spacing, common accents and optional units are ignored, and numeric answers allow a small tolerance and scientific notation (`3.2e5`, `3.2 × 10^5`, `3.2 × 10⁵`).

### Study planner

Pick a **year → subject → topic**, then choose how to play. Filter topics by progress (New, Building, Mastered) or search within a subject. The global search box (`Ctrl/Cmd + K`) jumps straight to a topic.

### Game modes

| Mode | Questions | Time | Rules |
| --- | --- | --- | --- |
| **Sprint** | 10 | Untimed | Instant feedback, 2 hints |
| **Blitz** | As many as you can | 60 seconds | Instant feedback, +3 seconds per correct answer, 1 hint |
| **Boss Battle** | Up to 12 from the pool | 25 seconds per question | Take 8 HP off the Topic Titan; 3 lives, 1 hint |
| **Exam Paper** | 20 | 15 minutes | No hints, move between questions, feedback and review at the end |
| **Smart Practice** | 12 | Untimed | Adaptive mix weighted towards weaker and unseen topics; can be subject-wide or across all subjects |

- **Hints:** multiple-choice questions use 50:50 to remove two wrong options; typed questions reveal the first characters.
- **Exams:** question navigator dots, previous/next, "Skip question" and a "Finish the paper?" check if any questions are unanswered. After a mock exam, a **mock exam report** shows marks, time used, a topic breakdown, unanswered questions, the weakest topic to revise first and a suggested next mock, with a one-click **Sprint** button for the weakest topic.
- **Feedback:** every answer includes a short explanation; results include a score ring, XP, points, breakdown, new badges, level-up banner and a full answer review.
- **Read aloud and speak answer:** when turned on in Accessibility, every question shows a **Read aloud** button, and practice typed answers show a **Speak your answer** button (browser speech recognition).
- **Keyboard:** `A`–`D` or `1`–`4` to answer, `Enter` to submit or continue, `H` or `?` for a hint, `Esc` to leave (with confirmation), arrow keys in exams, `Ctrl/Cmd + K` for search.

### Study hub — new in v1.1, v1.2 and v1.3

Eight extra pages plug into the app through a small registry (`assets/js/plus-core.js`, documented in [PLUS_CONTRACT.md](PLUS_CONTRACT.md)). They appear in the sidebar, in the home **Study hub** tiles and in the mobile **More** sheet.

**Revision Guides** (`#/guides`) — new in v1.2
- A **topic guide for all 176 topics**: key facts, a 6-question quick check with show/hide answers and explanations, shuffle, your mastery for the topic, and buttons to start Sprint, Boss Battle, Exam Paper or Smart Practice on that topic.
- A **key-term glossary** with all 2,632 key terms from every subject: live search, subject filter, term-first ranking and an Open guide button for each term.
- **Print revision sheet:** a printable (or PDF) sheet with key facts, test-yourself questions and an answer key page. Clearly marked as Revora original practice, not an exam board paper.
- Remembers your last year, subject, topic and tab on this device. Leaving the page hides quick-check answers again.

**Backup & sync** (`#/backup`) — new in v1.2
- **Download backup file:** one JSON file with all Revora data in this browser (progress, accessibility, notifications, flashcards, timetable, study tools, Advanced Learning, Teacher Hub and revision guides). In the iPhone app this opens the iOS share sheet, so you can save the file to Files, AirDrop it or send it to another device.
- **Copy backup text** for browsers or apps where downloads are blocked; it falls back to the browser copy command when the clipboard API is refused.
- **Restore:** pick a backup file, see a plain summary of what it holds, confirm, and Revora replaces all data on this device and reloads. If saving fails part-way (for example storage is full), Revora puts the old data back and reports the error.
- Shows what is saved here, its size, and the last backup and restore times.
- The cloud sync card states clearly that student accounts and sync are **not connected**. Backup files are not encrypted, so keep them private.

**PC sync** (`#/backup` → PC sync card) — new in v1.3
- Saves your Revora data in a folder on your own PC with a small sync server that comes with the project (`npm run sync`). No account, no cloud service and no sign-up.
- **On this PC:** run `npm run sync`, open Revora, press **Connect** in the PC sync card. No pairing code is needed on the PC itself.
- **Other devices on the same Wi-Fi:** run `npm run sync -- --lan`, open the address shown in the sync window on the device, type the 6-digit pairing code, then press **Connect**.
- **Automatic:** changes made on a connected device are sent to the PC a few seconds after you make them. With automatic sync on, data from another device loads when you open Revora or when you close a quiz or exam; you can also press **Sync now**. A quiz or exam in progress is never interrupted: if new data is waiting, it loads as soon as you leave the quiz, close the results screen, or start the next quiz from the results screen. While the results screen is open and new data is waiting on the PC, a note says so; it appears by itself when automatic sync finds new data while the results are open (closing the results card also loads data that arrives later). After any load from the PC the page reloads once and says "Loaded new data from the PC."
- **First connection:** if both the device and the PC already have data, Revora asks which copy to keep, with a plain summary of each. After that, changes sync both ways; if two devices change the same section before they sync, the newest change wins.
- **Several devices, one PC:** every device that connects to the same PC shares the same data. The PC must be switched on and the sync window open.
- Stored in `sync-data/revora-sync.json` on the PC. Not encrypted; use it only on a home Wi-Fi you trust. Clearing browser data clears that device's copy, not the file on the PC.

**Flashcards** (`#/flashcards`)
- Build a deck from any topic (up to 40 cards) or create, edit and delete manual cards and decks.
- Study modes: **Flip & rate**, **Multiple choice**, **Type the answer**.
- Spaced repetition scheduling based on your rating (Again / Hard / Good / Easy) with due dates, learning steps and ease factor.
- Daily queue, due count, mastered count, retention estimate, review streak, import/export of decks as text/JSON, and share as text.
- Progress is saved on the device and offered as a daily reminder when cards are due.

**Revision timetable** (`#/timetable`)
- Add exam dates (subject, year, title, date, confidence) and your weekly study availability.
- **Generate a plan** that schedules realistic sessions around your exams, weakest topics and chosen session length, with breaks and spaced review.
- Today's tasks, weekly overview, exam countdowns, tick tasks off, start a session straight from a task, add your own tasks, delete tasks and clear the plan.
- Regenerate any time your exams or availability change.

**Study tools** (`#/tools`)
- **Focus timer:** 15/3, 25/5 and 45/10 Pomodoro presets, pause/reset, keeps time across tabs, records focus minutes and sessions.
- **Notes:** create, search, tag by subject, autosave, word count, read-aloud and delete.
- **Formulas:** 43 maths, physics and chemistry formulas with categories and live search.
- **Periodic table:** all 118 elements with facts, categories and detail view.
- **Converter:** length, mass, volume, speed, area, data, time and temperature, with swap.
- **Calculator:** a safe expression evaluator (no `eval`) with scientific functions, DEG/RAD, history, keypad, plus a quadratic solver that shows its working.

**Advanced Learning** (`#/advanced`)
- Five pathways for students ahead of their year: Advanced Mathematics, Olympiad Problem Solving, Advanced Sciences, Critical Thinking & Logic and University Preparation.
- Each pathway has a short briefing, 10 challenge questions with hints and full worked solutions, and an extension project.
- Score 8/10 or more to earn a printable **Revora Certificate of Completion**. Certificates say clearly that they are Revora awards, not official qualifications.

**Accessibility & SEND** (`#/access`)
- Themes (Light, Dark, Follow device), accent colours, page overlay colours (none, cream, blue, mint, rose).
- Reading: font size, line spacing, letter spacing, easy-read spacing, dyslexia-friendly font (Atkinson Hyperlegible), high contrast, reduce clutter, reading ruler, simplify questions.
- Focus: distraction-reduced study mode, break reminders, reduce motion.
- Timing: **extra working time** of 0%, +25% or +50% for Boss Battle and Exam Paper practice (Blitz stays at 60 seconds).
- **Read aloud** (text-to-speech), reading speed and voice test; **Speak your answer** (speech-to-text).
- Keyboard shortcut guide, and a reset button that leaves progress untouched.
- Every option is free and never locked behind a plan. Extra time is practice support only, not a replacement for formal access arrangements.

**Notifications** (bell in the top bar)
- In-app notification centre with unread badge, mark all read, clear, and reminder settings.
- Automatic reminders: daily revision reminder at your chosen time, flashcards due, exam countdowns (7, 3, 1 day and exam day), today's plan, streak protection, weekly report on Sunday evening, plus achievements from flashcards, timetables, focus sessions and Advanced Learning.
- Optional **browser notifications** when you allow them (while Revora is open in a tab or installed app). No server push.

**Teacher Hub** (`#/teach`) — a local toolbox for teachers and tutors (no account needed, saved on this device)
- **Worksheet maker:** build printable worksheets, homework, mini quizzes and exit tickets from the real Revora question bank by year, subject, topic, question style (mixed, multiple choice or written answers) and number of questions (1–30), with an optional answer key and explanations. Preview, print or save as PDF, save up to 30 sheets, and shuffle for a different set. Preview, print and save always use the same questions.
- **Lesson planner:** plan title, subject, class, duration, date, objectives, key vocabulary, starter, main activities, differentiation and SEND support, assessment, plenary, resources and homework. Autosaves as you type, lists saved plans, duplicates and prints (or saves as PDF).
- **Class tools:** class list (first names or initials only, up to 60), fair random name picker with no repeats, group maker (by number of groups), seating-plan shuffler and printable seating plan.
- **Class timer:** 1–20 minute presets plus a custom time up to 120 minutes, named label, start/pause/reset, beeps when time is up, keeps running across pages.
- **Rubric maker:** up to 12 criteria with marks and success descriptors, live preview, saves up to 20 rubrics and prints a marking sheet with a comment area. Clearly labelled as a general teacher tool, not an official mark scheme.
- **Markbook:** assessments with title, date and total marks, class list marks with live colour bands, average, average %, highest, lowest and pass count, CSV export and a printable mark sheet.
- **Question explorer:** browse and search all 8,134 original questions by year, subject, topic and key words, with answers and explanations (toggle answers for projecting on the board).
- **Printables library (12 ready-to-print resources):** Frayer model, KWL chart, Venn diagram, Cornell notes, exit tickets, revision mat, essay plan, weekly revision timetable, exam technique guide, questioning planner, practical write-up frame and peer feedback slips. Each opens in a print preview and prints or saves as PDF.
- Rewards and limits: no student personal data should be entered; lists, plans, rubrics and marks stay in this browser only.

### Points, XP and motivation

- **XP and levels:** titles progress from Level 1 "Curious" through Starter, Builder, Achiever, Scholar, Strategist and Master to "Legend" at Level 8 and beyond. XP also drives your daily goal (50 XP) and weekly sample league.
- **Points (shown as "pts"):** 100 pts = £1 reward value guide.
  - Sprint: 10 pts + 12 XP per correct, +30 pts and +20 XP for finishing, +40 pts for a flawless run.
  - Blitz: 8 pts + 8 XP per correct.
  - Boss Battle: 14 pts + 16 XP per correct, +60 pts and +30 XP for winning, +40 pts for a flawless win. A loss pays no bonus.
  - Exam Paper: 10 pts + 12 XP per correct, +30 pts and +25 XP when all 20 questions are answered, +50 pts for a flawless paper. Unanswered questions score zero and earn no bonus.
  - Flawless bonuses require every answer correct and no hints used.
  - Only answered questions count. Unanswered exam questions do not count as seen or wrong, do not affect topic mastery and do not extend your streak. A run with no answers adds no points, XP or session credit.
  - A Boss timeout uses a life, so it counts as an answered miss. A partial exam shows "Paper finished early", earns no paper or flawless bonus, and cannot complete the daily Sharp shooter quest or badge.
- **Daily goal and day streak:** track XP earned today and consecutive active days.
- **Daily quests:** four quests per day (Warm up, On a roll, Sharp shooter, Boss energy) with claimable point rewards.
- **Badges:** 8 achievements, from "First steps" to "Boss slayer" and "Sharp shooter".
- **Mastery:** per-topic mastery percentage and status (New, Building, Mastered), per-subject progress, last-7-days activity, overall accuracy and recent sessions.
- **Weekly league:** a sample leaderboard seeded with demo learners, clearly labelled as demo data.

### Rewards preview

- **Starting balance:** 250 welcome points.
- **Catalogue:** 29 rewards in 6 categories — Gaming, Gift cards, Food & drink, Style, Streaming and Discounts.
- **Brands shown:** Amazon, Roblox, Greggs, Spotify, Fortnite (V-Bucks), Xbox, PlayStation, Steam, Nintendo, Minecraft, Discord Nitro, Google Play, Apple, Uber Eats, Netflix, McDonald's, Nando's, YouTube Premium, Deliveroo, ASOS, Love2shop, Nike, Costa, JD Sports, KFC, Boots, Student Beans, UNiDAYS and Odeon.
- **How it behaves now:** when you can afford a reward, **Redeem** opens a confirmation dialog with your balance before and after. Confirming deducts the points and creates a **sample voucher code** (format `RV-XXXX-XXXX`). Recent preview vouchers appear on the Rewards page with a copy button.
- **What is not live:** no real voucher is purchased, no code works in a real store, and there is no payment or fulfilment partner connected. The UI labels this clearly in the hero, modal, voucher list and footer.

#### Connecting real rewards later

The rewards flow is isolated so a real backend can be added without redesigning the UI:

1. **Catalogue and pricing** live in `assets/js/rewards-data.js`.
2. **Earning and spending** happen in `assets/js/state.js` (`finishSession`, `redeemReward`, `nextReward`, `voucherCode`).
3. **UI copy and dialogs** live in `assets/js/views.js` (`renderRewards`, `openRedeem`).

For real fulfilment you will need a server-side ledger and accounts (so points cannot be edited in `localStorage`), a rewards/fulfilment provider or gift-card API, and a redemption endpoint that issues codes only after server-side checks. You will also need age-appropriate terms, fraud limits and privacy/data-protection review. Replace the sample-code path and the "preview" labels once that exists.

---

## Project structure

```text
revora/
├── index.html                  App shell, CSS/JS order, manifest, font preload
├── manifest.webmanifest        Installable web app manifest (name, icons, colours)
├── sw.js                       Service worker: offline shell cache, notification clicks, push hook
├── serve.mjs                   Zero-dependency static server (127.0.0.1:4173)
├── package.json                npm start, validate, check scripts
├── README.md                   This file
├── COMPLETION_REPORT.md        What is built, what is not, and why
├── PLUS_CONTRACT.md            Developer notes for the plug-in module registry
├── assets/
│   ├── css/                    styles.css + one stylesheet per module (access, plus, notify, flashcards, plan, toolkit, advanced, teach, guides, backup, pcsync, extras)
│   ├── fonts/                  Bricolage Grotesque, DM Sans, Atkinson Hyperlegible (+ OFL licence)
│   ├── icons/                  App icons (180–1024 px, maskable, icon.ico)
│   └── js/
│       ├── bank-*.js           Question bank (7 subjects + core builder)
│       ├── rewards-data.js     Rewards catalogue, daily quests and badges
│       ├── icons.js            Inline SVG icon set
│       ├── state.js            Local state, scoring, mastery, quests, badges, grading, league
│       ├── ui.js               Toasts, modals, sounds, confetti, formatting helpers
│       ├── views.js            Chrome, onboarding, Home, Learn, Rewards, Progress, Settings, search
│       ├── session.js          Session engine + exam report + read-aloud/speak-answer buttons
│       ├── plus-core.js        Plug-in registry (views, actions, nav, hooks)
│       ├── prefs.js            Accessibility and appearance preferences (RevoraPrefs)
│       ├── notify.js           Notification centre, reminder engine, browser notifications
│       ├── flashcards.js       Flashcards and spaced repetition
│       ├── plan.js             Revision timetable generator
│       ├── toolkit.js          Study tools (focus, notes, formulas, periodic table, converter, calculator)
│       ├── advanced-data.js    Advanced Learning pathways and questions
│       ├── advanced.js         Advanced Learning UI and certificates
│       ├── access.js           Accessibility & SEND centre
│       ├── teach.js            Teacher Hub: worksheets, lesson planner, class tools, timer, rubrics, markbook, explorer, printables
│       ├── guides.js           Revision guides: key facts, quick checks, printable sheets, key-term glossary
│       ├── backup.js           Backup & sync: download, copy and restore all Revora data
│       ├── pcsync.js           PC sync: card on the Backup page, change tracker, push and pull sync
│       └── app.js              Hooks, boot, hash router, delegated actions, keyboard shortcuts
├── desktop/                    Electron wrapper + electron-builder config (EXE, DMG)
├── ios/                        SwiftUI + WKWebView wrapper (XcodeGen, IPA)
├── .github/workflows/          desktop.yml (EXE + DMG) and ios.yml (IPA) → release app-latest
└── scripts/
    ├── validate-bank.mjs       Question-bank validator and stats reporter
    ├── check-scoring.mjs       Scoring rules check (points, XP, streaks, badges)
    ├── check-access.mjs        Accessibility & SEND logic check
    ├── check-flashcards.mjs    Flashcard scheduling and deck logic check
    ├── check-plan.mjs          Timetable generator logic check
    ├── check-toolkit.mjs       Study tools logic check
    ├── check-advanced.mjs      Advanced Learning data and quiz logic check
    ├── check-teach.mjs         Teacher Hub logic check (worksheets from the real bank, planner, markbook, timer, rubrics, printables)
    ├── check-guides.mjs        Revision guides logic check (facts, glossary, quick check, sheets, render, actions)
    ├── check-backup.mjs        Backup & sync logic check (keys, format, parse, restore, summary, render, actions)
    ├── check-pcsync.mjs        PC sync logic check (server, merge, tombstones, client, rollback, card, client-server flows)
    ├── sync-server.mjs         PC sync server: keeps Revora data in sync-data/revora-sync.json (npm run sync)
    ├── make-icons.py           App icon generator (Python standard library only)
    └── make-zip.py             Builds the release source zip (excludes build output and local folders)
```

---

## Data and privacy

- Everything is stored in this browser's or app's `localStorage`. There is no backend, no account and no analytics. Revora makes no network requests unless you connect **PC sync**, and then it talks only to the PC sync address you enter (your own PC or local network).
- Storage keys: `revora_state_v1` (progress, points, settings), `revora_prefs_v1` (accessibility and appearance), `revora_notify_v1` (notifications and reminder settings), `revora_flashcards_v1`, `revora_plan_v1`, `revora_tools_v1`, `revora_advanced_v1`, `revora_teach_v1` (teacher plans, class list, rubrics, markbook, saved sheets), `revora_guides_v1` (last guide selection), `revora_backup_v1` (last backup and restore times). PC sync also keeps `revora_pcsync_meta` (connection settings and sync state); it is not included in backup files and is not synced.
- **PC sync** (`npm run sync`) keeps a copy of your `revora_*_v1` data in `sync-data/revora-sync.json` on your PC, so the devices that connect to that PC share it. The connection is plain HTTP on your own PC or local Wi-Fi (not encrypted), and the sync file is not encrypted. The pairing code stops other devices on your Wi-Fi from connecting; it is not encryption. The sync server only answers Revora's own pages (the app on this PC, the page it serves itself and the hosted site); other websites get 403. Nothing is sent to the internet.
- **Backup files** (`#/backup`) contain every `revora_*_v1` key as JSON. The file is not encrypted and can hold notes and Teacher Hub class lists and marks, so keep it private. Restoring replaces all Revora data on that device.
- **Reset all progress** in Settings clears progress and the Study hub data (with a confirmation step) and reopens onboarding. Accessibility preferences and reminder settings are kept.
- The service worker caches app files for offline use. Nothing is uploaded to the internet.
- The name field is optional and stays on the device.

---

## Customising

- **Add or edit questions:** edit the relevant `bank-*.js` file. Each topic has `facts` (pairs, auto-expanded in both directions), optional `extras` (authored MCQs as `[question, correct, [3 wrongs], why, difficulty]`) and an optional `gen` naming a generator registered with `RevoraBank.registerGenerator`. Then run `node scripts/validate-bank.mjs`.
- **Add a subject or topic:** register it in the subject's `RevoraBank.registerSubject({...})` block. The planner, search, progress and stats read from the bank automatically.
- **Change scoring, time limits or mode names:** edit `MODES` in `assets/js/state.js`.
- **Change rewards, costs, quests or badges:** edit `assets/js/rewards-data.js`.
- **Change the look:** colour, type, spacing and theme tokens are at the top of `assets/css/styles.css`; subject accent themes are in `THEMES` in `assets/js/state.js`; accessibility options are in `assets/js/prefs.js` and `assets/css/access.css`.
- **Change app icons:** edit `scripts/make-icons.py` and run it with Python to regenerate `assets/icons/*`.

---

## Validation and quality checks

Run from `revora/`:

```bash
npm run check:all
```

or individually:

```bash
node scripts/validate-bank.mjs
node scripts/check-scoring.mjs
node scripts/check-access.mjs
node scripts/check-flashcards.mjs
node scripts/check-plan.mjs
node scripts/check-toolkit.mjs
node scripts/check-advanced.mjs
node scripts/check-teach.mjs
node scripts/check-guides.mjs
node scripts/check-backup.mjs
node scripts/check-pcsync.mjs
```

Current result: all checks pass — **8,134 questions, 176 topics, 7 subjects**; scoring, accessibility (68 checks), flashcards (75), timetable (162), toolkit (184), Advanced Learning (156), Teacher Hub (226), Revision Guides (101), Backup & sync (92), PC sync (268) logic checks all green.

The scoring check verifies: a blank exam adds nothing and earns no session, streak, badge or history credit; a partial exam pays only for correct answers and gets no completion or flawless bonus; a full exam gets the paper bonus and a flawless paper gets the flawless bonus; a Boss loss never pays the win or XP bonus; a Boss timeout counts as an answered miss; a Boss win pays the win bonus and +30 XP; Sprint bonuses need all 10 answers; Blitz pays only per correct answer; Smart Practice never sets a last topic.

Browser checks during development (Chromium, local server, 1280 px and 390 px wide): onboarding, Home and the Study hub tiles, all 7 original routes and all 8 Study hub routes, Sprint, Boss, Exam Paper with extra time, read-aloud and the exam report, Smart Practice, flashcards (topic deck, reveal, rate, back), timetable (add exam, generate, tick task, start session), study tools (focus timer, notes autosave, formula search, periodic table, converter, calculator, quadratic solver), Advanced Learning (pathway, quiz, feedback, back), accessibility toggles and persistence after reload, notifications (reminders, badge, panel, mark read, mark all read, settings, reset behaviour) and zero console errors. No horizontal overflow on any route at 390 px.

Teacher Hub browser checks: worksheet maker (type, style, year, subject, topic, count and title change the preview; preview, print preview and saved sheet use the same seeded questions; shuffle changes the set; print calls the browser print dialog), lesson planner (create, autosave, live title, duplicate, delete with confirm, print preview), class tools (bulk and single add, duplicate guard, fair picker to exhaustion, reset, groups, seating plan and print), class timer (saved start time, presets, custom time, label, start/pause/reset), rubric maker (add criteria, live total and preview, save, reopen, print with title), markbook (new assessment, rename, total marks, live average/percentage/bands, CSV export, print, delete), question explorer (search without losing focus, accurate match counts, filters, hide answers), printables (all 12 listed; view, print preview and print), mobile 390 px with no overflow on all 8 tabs, home Study hub tile and mobile More sheet (opens, navigates, closes).

Revision Guides and Backup browser checks: 176 topic guides with facts and quick checks; year, subject and topic pickers; shuffle changes the set and hides answers; show/hide answers; mastery card; Sprint, Boss, Exam and Smart Practice buttons pass the right session options; print preview sheet with facts, questions and answer key, and the print dialog is called; glossary search keeps focus, counts are accurate, subject filter and empty state work, open guide jumps to the right topic; backup page lists saved sections, download makes the file and records the time, invalid file is rejected with a message and no confirm dialog, valid file opens a confirm with a plain summary, confirming restores the data, shows the last restore time and reloads; at 390 px there is no horizontal overflow on either new page or on the print sheet; zero console errors; home Study hub tiles (8), mobile More sheet opens, navigates to both new pages and closes; leaving the Guides page hides answers again, copy backup text works (or reports honestly if both copy methods are refused), and checks pass in Node (101 + 92).

PC sync browser checks (headless Chrome against the real sync server, 1280 px and 390 px wide): the Backup page shows the PC sync card above the cloud card and loads its CSS and JS; Connect from the app on the PC (no code) saves the device's data to the sync file; Sync now pulls newer data from the PC and reloads; automatic sync sends a change to the PC a few seconds after it is made; a second device saves to the same file and the card shows two devices; a fresh device that opens the PC sync address has that address prefilled, loads the PC's data on Connect and shows Connected; both copies open the choice card when both have data; the connected card shows the right counts; a reload keeps the connection and the synced progress; Disconnect stops syncing but keeps the data on the device; zero console errors; no horizontal overflow at 390 px on the connect, connected and choice cards. With two browser profiles on one real sync server, newer data pushed from the second profile loads on the first profile by itself when a quiz is closed with its X button and when an exam is closed with Escape: Sync now during the quiz says the data will load when the quiz or exam closes, the local data stays unchanged until the close, then the page reloads once, shows the newer progress, stays connected and settles; zero console errors and no horizontal overflow at 390 px on the Backup page. v1.3.2 browser checks (18 of 18 passed, two browser profiles on one real sync server): a full Sprint quiz on profile A reaches the results screen with an empty, hidden live waiting slot; when profile B then pushes newer data (555 XP), the note "New data is on the PC. It will load when you close this screen." appears by itself in the live region (the old data stays and the results remain open; the results screen with the note has no horizontal overflow at 390 px); **Play again** closes the results screen and starts a new quiz at once, PC sync starts the load but does not interrupt the new quiz or reload, and closing that quiz with its X button loads 555 XP, reloads once, shows "Loaded new data from the PC." after the reload, and stays settled and connected; closing an exam on profile A with Escape loads 640 XP, reloads once, shows the same post-reload message and settles; zero console errors in both profiles and no horizontal overflow at 390 px on the Backup page. Node checks also cover the pairing code, rate limit, 413 and 6 MB limits, blocked file paths, corrupt-file recovery, tombstones, rollback on a failed apply, and a failed address change that keeps the working connection.

Desktop build checks: Electron smoke test loads the bundled app headless (`SMOKE_OK title="Revora — Revision that rewards you" questions=8134 topics=176 subjects=7`), and a Windows NSIS installer was built locally (122 MB, unsigned). The macOS DMG and iPhone IPA are built only on GitHub Actions macOS runners; see the release page for their status.

Not tested: real iPhone/iPad or Android devices, real macOS installs, screen readers, physical microphone input, and the live Windows installer install flow on a clean machine. PC sync was not tried between two physical devices on a real Wi-Fi network: the second device was a separate browser profile on the same PC, and `--lan` (binding all interfaces, pairing code, lockout) was checked with direct requests on the LAN interface. The Windows Firewall prompt for Node.js was not exercised.

---

## Known limitations

- **Preview rewards only.** No real payouts, no fulfilment partner, sample codes only.
- **Local-first state, no accounts.** Progress is stored in this browser. There are no accounts and no cloud sync, so clearing browser data clears that device's progress, and a device that never connects to your PC does not sync. Use **Backup & sync** (`#/backup`) for a backup file, or **PC sync** (`npm run sync`) to share data between devices that can reach your PC. A backup file is a manual copy, not live sync: changes made after the backup are not included.
- **No AI tutor, no payments, no portals.** The AI tutor, subscriptions and checkout, teacher/school portal (accounts, classes, invitations, homework and submissions), parent portal, admin dashboard, analytics, community features and moderation are not built. They need a secure backend and third-party services (see `COMPLETION_REPORT.md`).
- **Teacher Hub is local to one device.** Plans, class lists, rubrics, marks and saved sheets are stored in this browser only. It does not sync across devices by itself (a backup file includes Teacher Hub data) and it is not a school management system. Do not enter student surnames, contact details or other personal data.
- **Revision guides are study aids, not full textbooks.** Key facts come from the topic fact pairs in the question bank and the quick check comes from the topic's practice questions. Topics without written facts show a note instead of a fact list. The glossary has 2,632 unique key terms after removing exact repeats.
- **Backup files are not encrypted.** Anyone with the file can read the data in it. Backup & sync is not cloud sync and does not merge two devices: restoring replaces everything on the device.
- **PC sync is local and unencrypted.** It keeps data in a plain JSON file on your PC (`sync-data/revora-sync.json`) and sends it over plain HTTP on your PC or local Wi-Fi. There are no accounts, no passwords and no encryption: use it only on a PC and home Wi-Fi you trust. The PC must be switched on with the sync window open, and other devices must be on the same Wi-Fi with `--lan`. If two devices change the same section before they sync, the newest change wins and the other change is lost. The sync server accepts connections from this PC only unless you start it with `--lan`, and then other devices need the pairing code shown in the window (a new code each start).
- **No database or server API.** Everything is client-side. Points, XP and redemptions can be edited by anyone with developer tools. This is fine for a prototype, not for real rewards.
- **Reminders run while the app is open.** The notification engine checks reminders while Revora is open in a tab or installed app. Background push notifications on phones need a server with push credentials. Reminder delivery depends on the device clock and on the app being open at or after the reminder time.
- **Browser notifications need permission.** If the browser blocks notifications, in-app notifications still work. iOS Safari supports web push only for Home Screen apps on iOS 16.4+.
- **Speech features depend on the browser.** Read aloud uses the browser's built-in voices. Speak your answer uses the browser's speech recognition (best in Chrome/Edge) and may need a network connection. They are hidden or disabled when unsupported.
- **Sample league.** Other learners in the weekly league are demo data, not real users.
- **Subject coverage.** The bank covers 7 subjects for Years 7–11. Separate KS2, primary, A-level, BTEC/T-level and university courses, and exam-board-specific specifications (AQA, Edexcel, OCR, WJEC, EduCQAS, CCEA, Cambridge) are not built.
- **Content disclaimer.** Questions are written to follow England-style Years 7–11 topics but are not tied to a specific exam board or specification. Some prompts repeat across overlapping topics. Check content against your own specification before relying on it for exams.
- **Unsigned apps.** The Windows, macOS and iPhone builds are unsigned. SmartScreen, Gatekeeper and iOS will warn until the apps are code-signed with paid developer certificates; the IPA needs sideloading.
- **Generated questions.** Procedural questions use fixed seeds, so the bank is stable between loads; if you edit generators, question numbering and counts change.

---

## Credits and licences

- **Fonts:** Bricolage Grotesque and DM Sans, bundled locally as latin-subset WOFF2 files under the SIL Open Font License. Atkinson Hyperlegible is bundled for the dyslexia-friendly option under the SIL Open Font License (`assets/fonts/OFL-Atkinson.txt`).
- **Icons, illustrations, sounds and confetti:** original inline SVG, Web Audio and canvas code in this project.
- **Brand names and logos:** brand names and marks are shown only to illustrate a realistic rewards catalogue. They remain trademarks of their respective owners; this project is not affiliated with or endorsed by them.

Built as a standalone static web app with Electron and iOS wrappers in `revora/`.
