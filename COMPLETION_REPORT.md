# Revora — Completion Report (v1.1.1)

Date: 21 December 2026

This report says what is built, what is checked, and what is **not** built. Revora is honest about its limits: it is a complete, working, local-first revision product with no backend. The parts of the full vision that need accounts, a server, paid services or staff (AI tutor, payments, portals, community, analytics) are not built.

---

## 1. What was built in v1.1.0 and v1.1.1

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
- `npm run check:all` (`scripts/validate-bank.mjs`, `check-scoring.mjs`, `check-access.mjs`, `check-flashcards.mjs`, `check-plan.mjs`, `check-toolkit.mjs`, `check-advanced.mjs`, `check-teach.mjs`): all pass — 8,134 questions, 176 topics, 7 subjects; 68 accessibility checks, 75 flashcard checks, 162 timetable checks, 184 toolkit checks, 156 Advanced Learning checks, 226 Teacher Hub checks, all scoring rules.
- Teacher Hub browser testing in Chromium (desktop and 390 px wide): worksheet maker (all controls, preview, seeded print preview and saved sheet, shuffle, print), lesson planner (create, autosave, duplicate, delete, print), class tools (add, duplicate guard, picker to exhaustion, reset, groups, seating and print), timer (saved start time, presets, custom, label, start/pause/reset), rubric maker (criteria, live preview, save, reopen, print), markbook (rename, total, live stats and bands, CSV, print, delete), question explorer (live search, counts, filters, hide answers), printables (all 12, view and print preview), home Study hub tile, mobile More sheet, zero console errors, no horizontal overflow on any of the 8 tabs at 390 px.
- Browser testing in Chromium on the local server at 1280 px and 390 px wide: every route renders with zero console errors and no horizontal overflow at 390 px; flashcards (create topic deck, reveal, rate, back); timetable (add exam, generate 14-task plan, tick task, start Sprint from task); tools (focus timer, notes autosave, formula search, 118 elements, converter, calculator, quadratic solver); Advanced Learning (open pathway, start quiz, answer, worked solution, next, back); accessibility (theme, accent, font size, every toggle, prefs kept after reload, extra time gives 18:45 on the exam timer, read-aloud button appears, mic button appears on practice typed questions); notifications (reminders fired automatically, badge, panel list, mark one read and navigate, mark all read, settings toggle and time change, reset clears items but keeps prefs); Exam Paper with extra time, finish confirmation, mock exam report and Sprint recommendation button.
- Reset flow: progress, flashcards, timetable and notifications clear; reminder preferences and accessibility preferences stay.
- Electron smoke test and Windows installer build (local, before cleaning build output).

**Not checked:** the macOS DMG and iPhone IPA were not built on this Windows machine; they are built only by GitHub Actions. Check the **Actions** tab and the `app-latest` release on GitHub for their result. No real iPhone, iPad, Mac, screen reader or physical microphone was tested. The Windows installer was built but not installed on a clean machine.

---

## 3. What is NOT built (honest list)

The master prompt also asked for the items below. They are **not implemented**. Nothing here is faked or shown as working in the app.

### Needs accounts, a server and a database
- Student registration, login, secure sessions, email verification, password reset.
- Cloud sync across devices, backup and recovery, account deletion and data export.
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
- Building real accounts, payments and portals properly needs a service choice, an owner account with billing (for example Supabase, Stripe and an AI provider), legal review for under-18 users, and server-side testing that cannot be done honestly on a static site alone.

---

## 4. Suggested next steps (in order)

1. **Accounts and sync:** create a Supabase project (free tier exists; check current limits), add email auth, a `profiles`/`progress` table with row-level security, and sync `revora_state_v1` (and module keys) per user. Requires the owner's account and approval.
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
npm run check:all         # all logic checks
```

Deploy the web app (Vercel project `revora`, already linked in `.vercel/`):

```bash
npx --yes vercel@latest deploy --prod --yes
```

Build apps through GitHub Actions: push to `main` in `uzairahm014/revora`, or run the **Build Revora desktop apps** and **Build Revora iPhone app** workflows from the Actions tab. Outputs go to the `app-latest` pre-release.

Local desktop build: see the Quick start section of `README.md`.
Local iPhone build: see `ios/README.md`.
