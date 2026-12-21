/* Revora views: app chrome, onboarding, home, learn, rewards, progress and settings. */
(function () {
  "use strict";

  const BANK = window.RevoraBank;
  const DATA = window.RevoraRewards;
  const S = window.RevoraState;
  const U = window.RevoraUI;
  const ICON = U.icon;
  const esc = U.esc;
  const fmt = U.fmt;

  const NAV = [
    { route: "home", label: "Home", icon: "home" },
    { route: "learn", label: "Learn", icon: "book" },
    { route: "rewards", label: "Rewards", icon: "gift" },
    { route: "progress", label: "Progress", icon: "chartLine" }
  ];
  const ROUTE_TITLES = { home: "Home", learn: "Learn", rewards: "Rewards", progress: "Progress" };
  const MODE_SHORT = { sprint: "Sprint", blitz: "Blitz", boss: "Boss", exam: "Exam" };
  const STATUS_LABEL = { new: "New topic", building: "Building", mastered: "Mastered" };

  function app() { return window.RevoraApp; }
  function state() { return window.RevoraApp.state; }
  function subjectTheme(sid) {
    const subj = BANK.subjects[sid];
    return S.THEMES[(subj && subj.theme) || "lime"] || S.THEMES.lime;
  }
  function themeVars(themeName) {
    const t = S.THEMES[themeName] || S.THEMES.lime;
    return "--t-bg:" + t.bg + ";--t-soft:" + t.soft + ";--t-strong:" + t.strong + ";--t-ink:" + t.ink + ";";
  }
  function bar(pct, cls) {
    const p = Math.max(0, Math.min(100, Math.round(pct || 0)));
    return '<div class="bar ' + (cls || "") + '"><span style="width:' + p + '%"></span></div>';
  }
  function ring(pct) {
    const r = 46, c = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(100, pct || 0));
    const off = c * (1 - p / 100);
    return '<svg class="goal-ring" viewBox="0 0 112 112" aria-hidden="true">' +
      '<circle class="ring-track" cx="56" cy="56" r="' + r + '"/>' +
      '<circle class="ring-fill" cx="56" cy="56" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      "</svg>";
  }

  /* ---------- app chrome ---------- */
  function renderChrome(routeName) {
    const st = state();
    const sidebar = U.$("#sidebar");
    const topbar = U.$("#topbar");
    const bottom = U.$("#bottom-nav");
    const goal = S.dailyGoal(st);
    const lvl = S.levelInfo(st.xp);
    const name = st.profile.name || "Learner";
    const pageTitle = ROUTE_TITLES[routeName] || "Home";

    if (sidebar) {
      sidebar.innerHTML =
        '<a class="brand" href="#/home" data-route="home" aria-label="Revora home">' +
          '<span class="brand-mark">' + ICON("logo", 24) + "</span>" +
          '<span class="brand-text"><span class="brand-word">revora<span class="brand-dot">.</span></span><small>Learn · Play · Earn</small></span>' +
        "</a>" +
        '<nav class="side-nav" aria-label="Main navigation">' +
          NAV.map(function (n) {
            const active = routeName === n.route;
            return '<button type="button" class="side-link ' + (active ? "active" : "") + '" data-route="' + n.route + '"' + (active ? ' aria-current="page"' : "") + ">" +
              ICON(n.icon, 20) + "<span>" + n.label + "</span>" +
              (n.route === "rewards" ? '<i class="side-dot" aria-hidden="true"></i>' : "") +
            "</button>";
          }).join("") +
        "</nav>" +
        '<div class="side-spacer"></div>' +
        '<div class="side-goal">' +
          '<div class="sg-top"><span>Today\'s goal</span><strong>' + goal.xp + " / " + goal.goal + " XP</strong></div>" +
          bar(goal.pct, "bar-on-dark") +
          '<small>' + (goal.xp >= goal.goal ? "Daily goal complete. Nice one." : goal.goal - goal.xp + " XP to go today") + "</small>" +
        "</div>" +
        '<div class="side-profile">' +
          '<button type="button" class="sp-user" data-action="open-settings" aria-label="Open profile and settings">' +
            '<span class="avatar avatar-sm">' + esc(U.initials(st.profile.name, "R")) + "</span>" +
            '<span class="sp-text"><strong>' + esc(name) + "</strong><small>Level " + lvl.level + " · " + lvl.title + "</small></span>" +
          "</button>" +
          '<button type="button" class="side-gear" data-action="open-settings" aria-label="Settings">' + ICON("sliders", 18) + "</button>" +
        "</div>";
    }

    if (topbar) {
      topbar.innerHTML =
        '<div class="topbar-left">' +
          '<a class="mobile-brand" href="#/home" data-route="home" aria-label="Revora home"><span class="brand-mark">' + ICON("logo", 20) + "</span><span>revora<span class=\"brand-dot\">.</span></span></a>" +
          '<div class="top-crumbs"><span>Revora</span><i>/</i><strong>' + pageTitle + "</strong></div>" +
        "</div>" +
        '<div class="topbar-right">' +
          '<div class="top-search" role="search">' +
            ICON("search", 17) +
            '<input id="topic-search" type="search" placeholder="Find a topic…" autocomplete="off" spellcheck="false" aria-label="Search topics" aria-controls="search-results" aria-expanded="false">' +
            '<div id="search-results" class="search-results" hidden></div>' +
          "</div>" +
          '<div class="pill pill-coins" title="Your points balance">' + ICON("coin", 18) + "<strong>" + fmt(st.coins) + '</strong><span>pts</span></div>' +
          '<div class="pill pill-streak" title="Your daily learning streak">' + ICON("flame", 18) + "<strong>" + st.streak.count + '</strong><span>day streak</span></div>' +
          '<button type="button" class="avatar avatar-btn" data-action="open-settings" aria-label="Open settings">' + esc(U.initials(st.profile.name, "R")) + "</button>" +
        "</div>";
    }

    if (bottom) {
      bottom.innerHTML = NAV.map(function (n) {
        const active = routeName === n.route;
        return '<button type="button" class="bn-link ' + (active ? "active" : "") + '" data-route="' + n.route + '"' + (active ? ' aria-current="page"' : "") + ">" +
          ICON(n.icon, 21) + "<span>" + n.label + "</span></button>";
      }).join("");
    }
  }

  /* ---------- onboarding ---------- */
  function openOnboarding() {
    const st = state();
    const stats = BANK.stats;
    U.openModal({
      className: "modal-onboard",
      label: "Welcome to Revora",
      dismissible: false,
      noAutoFocus: true,
      html:
        '<div class="onboard">' +
          '<div class="onboard-art">' +
            '<div class="oa-glow" aria-hidden="true"></div>' +
            '<div class="oa-brand"><span class="brand-mark brand-mark-lime">' + ICON("logo", 24) + '</span><span>revora<span class="brand-dot">.</span></span></div>' +
            '<div class="oa-copy">' +
              '<span class="oa-kicker">' + ICON("sparkles", 16) + " Revision, but make it fun</span>" +
              '<h2>Revise smart.<br><span class="oa-hl">Play hard.</span><br>Get rewarded.</h2>' +
              '<p>Pick a year, choose a topic and turn what you revise into XP, points and real rewards.</p>' +
            "</div>" +
            '<div class="oa-feats">' +
              '<div class="oa-feat"><span class="oa-feat-ic">' + ICON("bookOpen", 20) + '</span><div><strong>' + fmt(stats.totalQuestions) + ' questions</strong><small>Across ' + stats.totalTopics + " topics</small></div></div>" +
              '<div class="oa-feat"><span class="oa-feat-ic">' + ICON("crown", 20) + '</span><div><strong>4 game modes</strong><small>Sprint, Blitz, Boss, Exam</small></div></div>' +
              '<div class="oa-feat"><span class="oa-feat-ic">' + ICON("gift", 20) + '</span><div><strong>Points &amp; rewards</strong><small>Gift cards, gaming, food &amp; more</small></div></div>' +
            "</div>" +
            '<div class="oa-stickers" aria-hidden="true">' +
              '<span class="oa-st st1" style="' + themeVars("lime") + '">' + ICON("maths", 22) + "</span>" +
              '<span class="oa-st st2" style="' + themeVars("sky") + '">' + ICON("science", 22) + "</span>" +
              '<span class="oa-st st3" style="' + themeVars("coral") + '">' + ICON("english", 22) + "</span>" +
              '<span class="oa-st st4" style="' + themeVars("amber") + '">' + ICON("history", 22) + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="onboard-form">' +
            '<span class="kicker">Let\'s set you up</span>' +
            "<h3>What are you revising for?</h3>" +
            "<p class=\"of-sub\">Choose your year to personalise your subjects and topics. You can change it later.</p>" +
            '<label class="field-label" for="ob-name">Your name <span>(optional)</span></label>' +
            '<input class="text-input" id="ob-name" maxlength="24" placeholder="e.g. Alex" autocomplete="given-name">' +
            '<div class="field-label">Your year</div>' +
            '<div class="year-pick" role="radiogroup" aria-label="Pick your year">' +
              S.YEARS.map(function (y) {
                const info = S.YEAR_INFO[y];
                return '<button type="button" class="yp-card" role="radio" aria-checked="false" data-ob-year="' + y + '">' +
                  '<strong>' + y + "</strong><span>Year " + y + "</span><small>" + info.stage + " · " + info.ages + "</small>" +
                "</button>";
              }).join("") +
            "</div>" +
            '<p class="form-err" id="ob-err" hidden>Pick your year to continue.</p>' +
            '<button type="button" class="btn btn-primary btn-lg btn-block" id="ob-start">Start learning ' + ICON("arrow-right", 18) + "</button>" +
            '<button type="button" class="link-btn ob-skip" id="ob-skip">Just browsing? Use Year 9</button>' +
            '<p class="ob-note">' + ICON("gift", 14) + " " + DATA.welcomeCoins + " welcome points are already in your wallet. Rewards are a preview for now.</p>" +
          "</div>" +
        "</div>",
      onMount: function (dialog) {
        let picked = null;
        const nameInput = U.$("#ob-name", dialog);
        const err = U.$("#ob-err", dialog);
        const startBtn = U.$("#ob-start", dialog);
        U.$$("[data-ob-year]", dialog).forEach(function (btn) {
          btn.addEventListener("click", function () {
            picked = Number(btn.getAttribute("data-ob-year"));
            U.$$("[data-ob-year]", dialog).forEach(function (b) {
              const on = b === btn;
              b.classList.toggle("selected", on);
              b.setAttribute("aria-checked", on ? "true" : "false");
            });
            err.hidden = true;
          });
        });
        function finish(year, name) {
          st.profile.name = String(name || "").trim().slice(0, 24);
          st.profile.year = year;
          st.profile.onboarded = true;
          S.saveState(st);
          U.closeModal();
          app().refresh();
          U.toast("Welcome to Revora! " + DATA.welcomeCoins + " points are in your wallet.", { icon: "sparkles", type: "coin" });
        }
        startBtn.addEventListener("click", function () {
          if (!picked) {
            err.hidden = false;
            const box = U.$(".year-pick", dialog);
            box.classList.remove("shake");
            void box.offsetWidth;
            box.classList.add("shake");
            return;
          }
          finish(picked, nameInput.value);
        });
        nameInput.addEventListener("keydown", function (e) {
          if (e.key === "Enter") startBtn.click();
        });
        U.$("#ob-skip", dialog).addEventListener("click", function () { finish(9, ""); });
      }
    });
  }

  /* ---------- home ---------- */
  function homeHero(st) {
    const goal = S.dailyGoal(st);
    const name = st.profile.name || "Learner";
    const week = S.lastNDays(7);
    const last = st.lastTopic ? BANK.getTopic(st.lastTopic.year, st.lastTopic.subject, st.lastTopic.topicId) : null;
    const primary = last
      ? '<button type="button" class="btn btn-dark btn-lg" data-action="start" data-mode="sprint" data-year="' + last.year + '" data-subject="' + last.subject + '" data-topic="' + esc(last.id) + '">' + ICON("play", 16) + ' Continue: <span class="btn-topic">' + esc(last.name) + "</span></button>"
      : '<button type="button" class="btn btn-dark btn-lg" data-action="go-learn">' + ICON("play", 16) + " Pick a topic</button>";
    let goalLine;
    if (goal.xp >= goal.goal) goalLine = "Daily goal complete. Anything else today is a bonus.";
    else if (goal.xp > 0) goalLine = (goal.goal - goal.xp) + " XP to hit today's goal.";
    else goalLine = "Earn " + goal.goal + " XP today to get the ball rolling.";
    return (
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<div class="hero-date"><span class="live-dot"></span>' + esc(S.todayLabel()) + "</div>" +
          '<h1 class="hero-title">' + esc(S.greeting()) + ', <span class="hero-name">' + esc(name) + '.</span><br>Ready for a <span class="hl-mark">quick win?</span></h1>' +
          '<p class="hero-sub">Pick a topic, answer a few questions, and turn what you revise into XP, points and real rewards.</p>' +
          '<div class="hero-actions">' +
            primary +
            '<button type="button" class="btn btn-outline btn-lg" data-action="smart" data-year="' + st.profile.year + '" data-subject="all">' + ICON("sparkles", 17) + " Smart Practice</button>" +
          "</div>" +
          (last ? '<button type="button" class="hero-link" data-action="go-learn">or browse all topics ' + ICON("arrow-right", 14) + "</button>" : "") +
          '<div class="hero-proof">' +
            "<span>" + ICON("bookOpen", 16) + " " + fmt(BANK.stats.totalQuestions) + " questions</span>" +
            "<span>" + ICON("compass", 16) + " Years 7–11</span>" +
            "<span>" + ICON("layers", 16) + " 7 subjects</span>" +
          "</div>" +
        "</div>" +
        '<div class="hero-art">' +
          '<div class="goal-card">' +
            '<div class="goal-top"><span>Today\'s goal</span><span class="goal-streak">' + ICON("flame", 15) + " " + st.streak.count + "-day streak</span></div>" +
            '<div class="goal-main">' +
              '<div class="goal-ring-wrap">' + ring(goal.pct) + '<div class="goal-ring-center"><strong>' + goal.pct + '%</strong><span>' + goal.xp + " / " + goal.goal + " XP</span></div></div>" +
              '<div class="goal-side"><strong>' + (goal.xp >= goal.goal ? "Goal smashed!" : (goal.xp > 0 ? "Nice start." : "Let\'s go.")) + "</strong><p>" + esc(goalLine) + "</p></div>" +
            "</div>" +
            '<div class="week-dots">' +
              week.map(function (key) {
                const d = st.days[key];
                const done = d && d.xp >= 50;
                const today = key === S.todayKey();
                const label = S.fromKey(key).toLocaleDateString("en-GB", { weekday: "narrow" });
                return '<span class="wd ' + (done ? "on " : "") + (today ? "today" : "") + '" title="' + esc(S.prettyDate(key)) + ": " + (d ? d.xp : 0) + ' XP"><i>' + (done ? ICON("check", 12) : "") + "</i><small>" + label + "</small></span>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<span class="hero-spark" aria-hidden="true">' + ICON("spark", 68) + "</span>" +
          '<div class="sticker sticker-a" style="' + themeVars("sky") + '" aria-hidden="true">' + ICON("science", 20) + "<span>Science</span></div>" +
          '<div class="sticker sticker-b" style="' + themeVars("lime") + '" aria-hidden="true">' + ICON("maths", 20) + "<span>Maths</span></div>" +
          '<div class="sticker sticker-c" style="' + themeVars("rose") + '" aria-hidden="true">' + ICON("french", 20) + "<span>French</span></div>" +
        "</div>" +
      "</section>"
    );
  }

  function subjectCard(st, sid, year) {
    const subj = BANK.subjects[sid];
    const stats = S.subjectStats(st, year, sid);
    return (
      '<button type="button" class="subj-card" style="' + themeVars(subj.theme) + '" data-action="open-subject" data-subject="' + sid + '" aria-label="Open ' + esc(subj.name) + ' for Year ' + year + '">' +
        '<span class="subj-top"><span class="subj-ic">' + ICON(subj.icon, 26) + '</span><span class="subj-arrow">' + ICON("arrow-up-right", 18) + "</span></span>" +
        '<span class="subj-body"><strong class="subj-name">' + esc(subj.name) + '</strong><span class="subj-tag">' + esc(subj.tagline) + "</span></span>" +
        '<span class="subj-meta">' + bar(stats.mastery, "bar-thin") +
          '<span class="subj-meta-row"><span>' + stats.topics + " topics · " + fmt(stats.questions) + " Qs</span><strong>" + stats.mastery + "%</strong></span>" +
        "</span>" +
      "</button>"
    );
  }

  function yearStrip(st) {
    return (
      '<section class="year-section">' +
        '<div class="section-head">' +
          '<div><span class="kicker">Your year</span><h2>What are you studying?</h2></div>' +
          '<button type="button" class="text-link" data-action="go-learn">Open study planner ' + ICON("arrow-right", 15) + "</button>" +
        "</div>" +
        '<div class="year-strip" role="group" aria-label="Choose your year">' +
          S.YEARS.map(function (y) {
            const info = S.YEAR_INFO[y];
            const active = Number(st.profile.year) === y;
            const count = BANK.stats.byYear[y] || 0;
            return '<button type="button" class="year-pill ' + (active ? "active" : "") + '" data-action="set-year" data-year="' + y + '" aria-pressed="' + active + '">' +
              '<span class="yp-num">' + y + "</span>" +
              '<span class="yp-text"><strong>Year ' + y + "</strong><small>" + info.stage + " · " + info.ages + " yrs</small></span>" +
              '<span class="yp-count">' + fmt(count) + " Qs</span>" +
              (active ? '<span class="yp-check">' + ICON("check", 14) + "</span>" : "") +
            "</button>";
          }).join("") +
        "</div>" +
      "</section>"
    );
  }

  function questsPanel(st) {
    const themes = ["amber", "coral", "mint", "lilac"];
    return (
      '<section class="panel quests-panel">' +
        '<div class="panel-head">' +
          '<div><span class="kicker">Daily quests</span><h2>Small wins, today only.</h2></div>' +
          '<span class="panel-note">' + ICON("clock", 14) + " Resets at midnight</span>" +
        "</div>" +
        '<div class="quest-list">' +
          DATA.quests.map(function (q, i) {
            const p = S.questProgress(st, q);
            const pct = Math.min(100, Math.round((p.value / p.target) * 100));
            let end;
            if (p.claimed) end = '<span class="quest-claimed">' + ICON("check", 15) + " Claimed</span>";
            else if (p.done) end = '<button type="button" class="btn btn-lime btn-sm" data-action="claim-quest" data-quest="' + q.id + '">Claim +' + q.coins + "</button>";
            else end = '<span class="quest-reward">' + ICON("coin", 15) + " +" + q.coins + "</span>";
            return (
              '<div class="quest ' + (p.done ? "done " : "") + (p.claimed ? "claimed" : "") + '">' +
                '<span class="quest-ic" style="' + themeVars(themes[i % themes.length]) + '">' + ICON(q.icon, 20) + "</span>" +
                '<div class="quest-info">' +
                  '<div class="quest-title-row"><strong>' + esc(q.title) + "</strong><span>" + p.value + " / " + p.target + "</span></div>" +
                  "<p>" + esc(q.desc) + "</p>" +
                  bar(pct, "bar-thin") +
                "</div>" +
                '<div class="quest-end">' + end + "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
      "</section>"
    );
  }

  function rewardsTeaser(st) {
    const featured = DATA.rewards.filter(function (r) { return r.featured; }).slice(0, 4);
    const pounds = (st.coins / DATA.pointRate).toFixed(2);
    return (
      '<section class="panel rewards-teaser">' +
        '<div class="rt-glow" aria-hidden="true"></div>' +
        '<div class="panel-head">' +
          '<div><span class="kicker kicker-on-dark">Rewards</span><h2>Your points, your perks.</h2></div>' +
          '<button type="button" class="text-link text-link-light" data-route="rewards">See all ' + ICON("arrow-right", 15) + "</button>" +
        "</div>" +
        '<div class="rt-wallet">' +
          '<div class="rt-balance"><small>Your balance</small><strong>' + fmt(st.coins) + ' <span>pts</span></strong></div>' +
          '<div class="rt-worth">Worth about<br><strong>£' + pounds + "</strong> in vouchers</div>" +
        "</div>" +
        '<div class="rt-grid">' +
          featured.map(function (r) {
            return '<div class="rt-item">' +
              '<span class="brand-tile brand-tile-sm" style="background:' + r.bg + ";color:" + r.fg + '">' + esc(r.mark) + "</span>" +
              '<span class="rt-item-text"><strong>' + esc(r.brand) + "</strong><small>" + esc(r.title) + " · " + fmt(r.cost) + " pts</small></span>" +
            "</div>";
          }).join("") +
        "</div>" +
        '<div class="rt-foot">' +
          '<button type="button" class="btn btn-lime" data-route="rewards">' + ICON("gift", 17) + " Explore rewards</button>" +
          '<small>Preview catalogue. Real fulfilment gets connected next.</small>' +
        "</div>" +
      "</section>"
    );
  }

  function renderHome() {
    const st = state();
    const year = st.profile.year;
    const cards = BANK.subjectOrder.map(function (sid) { return subjectCard(st, sid, year); });
    cards.push(
      '<button type="button" class="subj-card smart-card" data-action="smart" data-year="' + year + '" data-subject="all">' +
        '<span class="smart-deco" aria-hidden="true">' + ICON("spark", 58) + "</span>" +
        '<span class="subj-top"><span class="subj-ic">' + ICON("sparkles", 26) + '</span><span class="subj-arrow">' + ICON("arrow-right", 18) + "</span></span>" +
        '<span class="subj-body"><strong class="subj-name">Smart Practice</strong><span class="subj-tag">A 12-question mix built from your weakest topics.</span></span>' +
        '<span class="smart-cta">Build my mix ' + ICON("arrow-right", 14) + "</span>" +
      "</button>"
    );
    return (
      '<div class="page page-home">' +
        homeHero(st) +
        yearStrip(st) +
        '<section class="subjects-section">' +
          '<div class="section-head">' +
            '<div><span class="kicker">Year ' + year + " subjects</span><h2>Pick a subject. Find your flow.</h2></div>" +
            '<span class="section-note">' + ICON("bookOpen", 15) + " 5 topics per subject · 8,000+ questions</span>" +
          "</div>" +
          '<div class="subj-grid">' + cards.join("") + "</div>" +
        "</section>" +
        '<section class="home-split">' + questsPanel(st) + rewardsTeaser(st) + "</section>" +
      "</div>"
    );
  }

  /* ---------- learn ---------- */
  function topicsHTML(st, year, subjectId) {
    const topics = BANK.getTopics(year, subjectId);
    const theme = S.THEMES[(BANK.subjects[subjectId] || {}).theme || "lime"];
    const ui = app().ui;
    const q = String(ui.learnQuery || "").trim().toLowerCase();
    const statusFilter = ui.learnStatus || "all";
    const filtered = topics.filter(function (t) {
      const status = S.topicStatus(st, t);
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (q && !(t.name + " " + t.unit + " " + t.blurb).toLowerCase().includes(q)) return false;
      return true;
    });
    if (!filtered.length) {
      return '<div class="empty-state">' +
        '<span class="empty-ic">' + ICON("search", 26) + "</span>" +
        "<h3>No topics match those filters</h3>" +
        "<p>Try another word, or clear the filters to see all " + topics.length + " topics.</p>" +
        '<button type="button" class="btn btn-outline btn-sm" data-action="clear-topic-filters">Clear filters</button>' +
      "</div>";
    }
    return '<div class="topics-grid">' + filtered.map(function (t, i) {
      const ts = S.topicStats(st, t.key);
      const mastery = S.masteryForTopic(st, t);
      const status = S.topicStatus(st, t);
      const statusLabel = STATUS_LABEL[status];
      return (
        '<article class="topic-card anim-rise" style="--i:' + (i % 6) + '" data-topic="' + esc(t.id) + '">' +
          '<div class="tc-top">' +
            '<span class="unit-pill" style="background:' + theme.soft + '">' + esc(t.unit) + "</span>" +
            '<span class="tc-count">' + ICON("bookOpen", 14) + " " + t.count + " questions</span>" +
          "</div>" +
          '<div class="tc-main"><h3>' + esc(t.name) + "</h3><p>" + esc(t.blurb) + "</p></div>" +
          '<div class="tc-mastery">' +
            '<div class="tc-m-row"><span class="status-dot ' + U.statClass(status) + '">' + statusLabel + '</span><strong>' + mastery + "% mastery</strong></div>" +
            '<div class="bar"><span style="width:' + mastery + "%;background:" + theme.strong + '"></span></div>' +
          "</div>" +
          '<div class="tc-foot">' +
            '<span class="tc-best">' + (ts.best ? ICON("trophy", 14) + " Best " + ts.best + "%" : ICON("sparkles", 14) + " Not tried yet") + "</span>" +
            '<div class="mode-btns" role="group" aria-label="Choose a game mode for ' + esc(t.name) + '">' +
              ["sprint", "blitz", "boss", "exam"].map(function (m) {
                const mode = S.MODES[m];
                return '<button type="button" class="mode-btn mode-' + m + '" data-action="start" data-mode="' + m + '" data-year="' + year + '" data-subject="' + subjectId + '" data-topic="' + esc(t.id) + '" title="' + esc(mode.label + ": " + mode.blurb) + '">' +
                  ICON(mode.icon, 15) + "<span>" + MODE_SHORT[m] + "</span></button>";
              }).join("") +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("") + "</div>";
  }

  function renderLearn(route) {
    const st = state();
    const ui = app().ui;
    const year = Number(route.year) || st.profile.year;
    const subjectId = route.subject && BANK.subjects[route.subject] ? route.subject : (st.learn.subject || "maths");
    const subj = BANK.subjects[subjectId];
    const theme = S.THEMES[subj.theme] || S.THEMES.lime;
    const topics = BANK.getTopics(year, subjectId);
    const stats = S.subjectStats(st, year, subjectId);
    const yearTotal = BANK.stats.byYear[year] || 0;
    const counts = { all: topics.length, new: 0, building: 0, mastered: 0 };
    topics.forEach(function (t) { counts[S.topicStatus(st, t)]++; });
    const filter = ui.learnStatus || "all";
    const filters = [
      ["all", "All topics"], ["new", "New"], ["building", "Building"], ["mastered", "Mastered"]
    ];
    return (
      '<div class="page page-learn">' +
        '<div class="page-head">' +
          '<div><span class="kicker">Study planner</span><h1>Build your next session.</h1><p>Pick a year, choose a subject, then go deep on a topic. Every answer earns XP and points.</p></div>' +
          '<div class="head-stat"><span class="head-stat-ic">' + ICON("bookOpen", 22) + '</span><div><strong>' + fmt(yearTotal) + ' questions</strong><small>ready for Year ' + year + "</small></div></div>" +
        "</div>" +
        '<section class="planner-step">' +
          '<div class="step-head"><span class="step-num">1</span><h2>Pick your year</h2><span class="step-hint">' + S.YEAR_INFO[year].stage + " · Ages " + S.YEAR_INFO[year].ages + "</span></div>" +
          '<div class="year-tabs" role="group" aria-label="Pick year">' +
            S.YEARS.map(function (y) {
              const info = S.YEAR_INFO[y];
              const active = y === year;
              const yCount = BANK.topics.filter(function (t) { return t.year === y; }).length;
              return '<button type="button" class="year-tab ' + (active ? "active" : "") + '" data-action="learn-year" data-year="' + y + '" aria-pressed="' + active + '">' +
                '<span class="yt-num">' + y + '</span><span class="yt-text"><strong>Year ' + y + '</strong><small>' + info.stage + " · " + info.ages + '</small></span><span class="yt-topics">' + yCount + " topics</span>" +
              "</button>";
            }).join("") +
          "</div>" +
        "</section>" +
        '<section class="planner-step">' +
          '<div class="step-head"><span class="step-num">2</span><h2>Pick a subject</h2><span class="step-hint">7 subjects · ' + fmt(yearTotal) + ' questions</span></div>' +
          '<div class="subject-picker" role="group" aria-label="Pick subject">' +
            BANK.subjectOrder.map(function (sid) {
              const s = BANK.subjects[sid];
              const ct = BANK.getTopics(year, sid);
              const active = sid === subjectId;
              return '<button type="button" class="pick-subject ' + (active ? "active" : "") + '" style="' + themeVars(s.theme) + '" data-action="learn-subject" data-subject="' + sid + '" aria-pressed="' + active + '">' +
                '<span class="ps-ic">' + ICON(s.icon, 22) + '</span><span class="ps-text"><strong>' + esc(s.name) + '</strong><small>' + ct.length + " topics</small></span>" +
                (active ? '<span class="ps-check">' + ICON("check", 13) + "</span>" : "") +
              "</button>";
            }).join("") +
          "</div>" +
        "</section>" +
        '<section class="planner-step topic-step">' +
          '<div class="step-head"><span class="step-num">3</span><h2>Pick a topic</h2><span class="step-hint">Then choose how you want to play</span></div>' +
          '<div class="subject-banner" style="' + themeVars(subj.theme) + '">' +
            '<div class="sb-left"><span class="sb-ic">' + ICON(subj.icon, 28) + '</span><div><h3>' + esc(subj.name) + ' <span class="sb-year">· Year ' + year + '</span></h3><p>' + esc(subj.blurb) + "</p></div></div>" +
            '<div class="sb-right">' +
              '<div class="sb-stat"><strong>' + stats.mastery + '%</strong><small>mastery</small></div>' +
              '<div class="sb-stat"><strong>' + stats.started + "/" + stats.topics + '</strong><small>started</small></div>' +
              '<div class="sb-stat"><strong>' + fmt(stats.questions) + '</strong><small>questions</small></div>' +
              '<button type="button" class="btn btn-dark btn-sm" data-action="smart" data-year="' + year + '" data-subject="' + subjectId + '">' + ICON("sparkles", 16) + " Smart Practice</button>" +
            "</div>" +
          "</div>" +
          '<div class="topic-tools">' +
            '<div class="search-box">' + ICON("search", 17) + '<input id="topic-filter-search" type="search" placeholder="Search ' + esc(subj.name) + ' topics…" value="' + esc(ui.learnQuery || "") + '" autocomplete="off" aria-label="Search topics in ' + esc(subj.name) + '"></div>' +
            '<div class="chip-row" role="group" aria-label="Filter by progress">' +
              filters.map(function (f) {
                const active = filter === f[0];
                return '<button type="button" class="chip ' + (active ? "active" : "") + '" data-action="learn-filter" data-filter="' + f[0] + '" aria-pressed="' + active + '">' + f[1] + ' <span>' + counts[f[0]] + "</span></button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div id="topic-grid-wrap">' + topicsHTML(st, year, subjectId) + "</div>" +
        "</section>" +
      "</div>"
    );
  }

  /* ---------- rewards ---------- */
  function rewardCard(st, r, categoryLabel) {
    const can = st.coins >= r.cost;
    const pct = Math.min(100, Math.round((st.coins / r.cost) * 100));
    return (
      '<article class="reward-card ' + (can ? "can-afford" : "") + '">' +
        '<div class="rc-top">' +
          '<span class="brand-tile" style="background:' + r.bg + ';color:' + r.fg + '">' + esc(r.mark) + "</span>" +
          '<div class="rc-tags">' + (r.featured ? '<span class="tag tag-hot">Popular</span>' : "") + '<span class="tag">' + esc(categoryLabel) + "</span></div>" +
        "</div>" +
        '<div class="rc-body"><h3>' + esc(r.title) + "</h3><p>" + esc(r.detail) + "</p></div>" +
        '<div class="rc-foot">' +
          '<div class="rc-cost">' + ICON("coin", 17) + "<strong>" + fmt(r.cost) + "</strong><span>pts</span></div>" +
          (can
            ? '<button type="button" class="btn btn-primary btn-sm" data-action="redeem" data-reward="' + r.id + '">Redeem ' + ICON("arrow-right", 14) + "</button>"
            : '<span class="rc-need">Need ' + fmt(r.cost - st.coins) + " more</span>") +
        "</div>" +
        (!can ? '<div class="rc-progress" title="' + pct + '% of the way there">' + bar(pct) + "</div>" : "") +
      "</article>"
    );
  }

  function renderRewards() {
    const st = state();
    const ui = app().ui;
    const cat = ui.rewardsCategory || "all";
    const catMap = {};
    DATA.categories.forEach(function (c) { catMap[c.id] = c.label; });
    const sorted = DATA.rewards.slice().sort(function (a, b) {
      if (!!b.featured !== !!a.featured) return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      return b.popularity - a.popularity;
    });
    const filtered = sorted.filter(function (r) { return cat === "all" || r.category === cat; });
    const next = S.nextReward(st);
    const need = Math.max(0, next.cost - st.coins);
    const nextPct = Math.min(100, Math.round((st.coins / next.cost) * 100));
    const sessionsNeeded = Math.ceil(need / 110);
    const pounds = (st.coins / DATA.pointRate).toFixed(2);
    return (
      '<div class="page page-rewards">' +
        '<section class="wallet-hero">' +
          '<div class="wh-glow" aria-hidden="true"></div>' +
          '<div class="wh-copy">' +
            '<span class="kicker kicker-on-dark">Rewards hub</span>' +
            '<h1>Your effort.<br><span class="hl-lime">Real perks.</span></h1>' +
            '<p>Every correct answer earns points. Trade them for gift cards, game credit, food, streaming and discounts.</p>' +
            '<div class="wh-steps">' +
              '<div class="wh-step"><span>1</span><div><strong>Learn</strong><small>Answer questions and finish sessions.</small></div></div>' +
              '<div class="wh-step"><span>2</span><div><strong>Earn</strong><small>Collect points for every correct answer.</small></div></div>' +
              '<div class="wh-step"><span>3</span><div><strong>Redeem</strong><small>Swap points for rewards you actually want.</small></div></div>' +
            "</div>" +
          "</div>" +
          '<div class="wallet-card">' +
            '<div class="wc-top"><span>Your points balance</span><span class="wc-coin">' + ICON("coin", 22) + "</span></div>" +
            '<div class="wc-amount"><strong>' + fmt(st.coins) + "</strong><span>pts</span></div>" +
            '<p class="wc-value">≈ £' + pounds + " in voucher value <span>·</span> " + DATA.pointRate + " pts = £1 guide</p>" +
            '<div class="wc-next">' +
              '<div class="wc-next-row"><span>Next reward: ' + esc(next.title) + "</span><strong>" + fmt(next.cost) + " pts</strong></div>" +
              bar(nextPct, "bar-on-lime") +
              '<small>' + (need > 0 ? fmt(need) + " points to go — about " + sessionsNeeded + " short " + (sessionsNeeded === 1 ? "session." : "sessions.") : "You have enough for every reward in the catalogue.") + "</small>" +
            "</div>" +
          "</div>" +
        "</section>" +
        '<div class="notice">' +
          '<span class="notice-ic">' + ICON("info", 19) + "</span>" +
          '<div><strong>Rewards preview.</strong> Explore the catalogue and test the redemption flow now. Real voucher codes and payouts are not connected yet — that comes next.</div>' +
        "</div>" +
        '<section class="catalogue-section">' +
          '<div class="section-head">' +
            '<div><span class="kicker">Catalogue</span><h2>What will you treat yourself to?</h2></div>' +
            '<span class="section-note">' + filtered.length + " rewards shown</span>" +
          "</div>" +
          '<div class="chip-row rewards-chips" role="group" aria-label="Filter rewards by category">' +
            DATA.categories.map(function (c) {
              const count = c.id === "all" ? DATA.rewards.length : DATA.rewards.filter(function (r) { return r.category === c.id; }).length;
              const active = cat === c.id;
              return '<button type="button" class="chip ' + (active ? "active" : "") + '" data-action="filter-rewards" data-category="' + c.id + '" aria-pressed="' + active + '">' + esc(c.label) + " <span>" + count + "</span></button>";
            }).join("") +
          "</div>" +
          '<div class="rewards-grid">' + filtered.map(function (r) { return rewardCard(st, r, catMap[r.category] || "Reward"); }).join("") + "</div>" +
        "</section>" +
        (st.redemptions.length ? (
          '<section class="panel redemptions-panel">' +
            '<div class="panel-head"><div><span class="kicker">Your vouchers</span><h2>Recent redemptions</h2></div><span class="preview-pill">Preview codes</span></div>' +
            '<div class="redemption-list">' +
              st.redemptions.map(function (r) {
                return '<div class="redemption-row">' +
                  '<span class="brand-tile brand-tile-sm" style="background:' + r.bg + ';color:' + r.fg + '">' + esc(r.mark) + "</span>" +
                  '<div class="rd-info"><strong>' + esc(r.title) + '</strong><small>' + esc(S.prettyDate(r.date)) + " · " + fmt(r.cost) + ' pts · Preview voucher</small></div>' +
                  '<code class="rd-code">' + esc(r.code) + "</code>" +
                  '<button type="button" class="btn btn-ghost btn-sm" data-action="copy-code" data-code="' + esc(r.code) + '">' + ICON("copy", 14) + " Copy</button>" +
                "</div>";
              }).join("") +
            "</div>" +
            '<p class="redemption-note">' + ICON("info", 14) + " These are sample codes for the preview. Real codes will be issued by reward partners once fulfilment is connected.</p>" +
          "</section>"
        ) : "") +
      "</div>"
    );
  }

  /* ---------- progress ---------- */
  function leagueHTML(st) {
    const rows = S.league(st);
    let html = '';
    rows.forEach(function (r) {
      if (r.rank === 4) html += '<div class="promo-line"><span>' + ICON("arrow-up", 13) + " Promotion zone</span></div>";
      const top = r.rank <= 3;
      html += '<div class="league-row ' + (r.me ? "me " : "") + (top ? "top" : "") + '">' +
        '<span class="league-rank">' + r.rank + "</span>" +
        '<span class="avatar avatar-sm" style="background:' + r.color + ';color:#111713">' + esc(r.initials || "?") + "</span>" +
        '<span class="league-name">' + esc(r.name) + (r.me ? ' <i>You</i>' : "") + "</span>" +
        '<span class="league-xp">' + fmt(r.xp) + " <small>XP</small></span>" +
      "</div>";
    });
    return html;
  }

  function renderProgress() {
    const st = state();
    const lvl = S.levelInfo(st.xp);
    const overall = S.overallStats(st);
    const week = S.last7(st);
    const weekTotal = S.weeklyXp(st);
    const maxXp = Math.max(50, ...week.map(function (d) { return d.xp; }));
    const today = S.todayKey();
    const year = st.profile.year;
    const unlocked = new Set(st.badges.map(function (b) { return typeof b === "string" ? b : b.id; }));
    const league = S.league(st);
    const me = league.find(function (r) { return r.me; });
    const bestDay = week.reduce(function (a, d) { return d.xp > a.xp ? d : a; }, { key: null, xp: 0 });
    const modeIcons = { sprint: "bolt", blitz: "timer", boss: "crown", exam: "flag" };

    const bars = week.map(function (d) {
      const h = d.xp > 0 ? Math.max(8, Math.round((d.xp / maxXp) * 100)) : 3;
      const dt = S.fromKey(d.key);
      const day = dt.toLocaleDateString("en-GB", { weekday: "short" });
      const dateNum = dt.getDate();
      return '<div class="xp-col ' + (d.key === today ? "today " : "") + (d.xp > 0 ? "has-xp" : "") + '" title="' + esc(S.prettyDate(d.key)) + ": " + d.xp + ' XP">' +
        '<span class="xp-val">' + (d.xp > 0 ? d.xp : "") + "</span>" +
        '<div class="xp-track"><div class="xp-fill" style="height:' + h + '%"></div></div>' +
        '<span class="xp-day">' + day + "</span><small>" + dateNum + "</small>" +
      "</div>";
    }).join("");

    const masteryRows = BANK.subjectOrder.map(function (sid) {
      const subj = BANK.subjects[sid];
      const stats = S.subjectStats(st, year, sid);
      return '<button type="button" class="mastery-row" data-action="open-subject" data-subject="' + sid + '" style="' + themeVars(subj.theme) + '">' +
        '<span class="mr-ic">' + ICON(subj.icon, 20) + "</span>" +
        '<span class="mr-body"><span class="mr-top"><strong>' + esc(subj.name) + '</strong><span>' + stats.started + "/" + stats.topics + ' topics · ' + stats.mastery + '%</span></span>' +
        '<span class="bar bar-thin"><span style="width:' + stats.mastery + '%;background:' + S.THEMES[subj.theme].strong + '"></span></span></span>' +
        '<span class="mr-arrow">' + ICON("chevron-right", 16) + "</span></button>";
    }).join("");

    const badgeCards = DATA.badges.map(function (b) {
      const on = unlocked.has(b.id);
      const t = S.THEMES[b.theme] || S.THEMES.lime;
      return '<div class="badge-card ' + (on ? "unlocked" : "locked") + '" title="' + esc(b.desc) + '">' +
        '<span class="badge-ic" style="' + (on ? "background:" + t.bg + ";color:" + t.ink : "") + '">' + ICON(on ? b.icon : "lock", 22) + "</span>" +
        '<strong>' + esc(b.name) + "</strong><small>" + esc(b.desc) + "</small>" +
      "</div>";
    }).join("");

    const sessionRows = st.sessions.length ? st.sessions.slice(0, 6).map(function (r) {
      const subj = BANK.subjects[r.subject];
      const mode = S.MODES[r.mode] || S.MODES.sprint;
      const iconName = r.subject === "all" || !subj ? "sparkles" : subj.icon;
      return '<div class="session-row">' +
        '<span class="sr-ic" style="' + (subj ? themeVars(subj.theme) : themeVars("lime")) + '">' + ICON(iconName, 19) + "</span>" +
        '<div class="sr-info"><strong>' + esc(r.name) + '</strong><small>' + esc(r.subjectName) + " · " + esc(mode.label) + " · " + esc(S.prettyDate(r.date)) + "</small></div>" +
        '<span class="sr-score">' + r.correct + "/" + r.total + " · " + r.accuracy + '%</span>' +
        '<span class="sr-gain">+' + r.xp + " XP</span>" +
        '<span class="sr-gain sr-coins">+' + r.coins + " pts</span>" +
      "</div>";
    }).join("") : '<div class="empty-state empty-sm"><span class="empty-ic">' + ICON("chartLine", 26) + '</span><h3>No sessions yet</h3><p>Finish a Sprint and your stats, streak and chart will light up here.</p><button type="button" class="btn btn-primary btn-sm" data-action="go-learn">Start a session</button></div>';

    return (
      '<div class="page page-progress">' +
        '<div class="page-head">' +
          '<div><span class="kicker">Progress</span><h1>Look how far you\'ve come.</h1><p>Every session adds up. Here\'s your learning story so far.</p></div>' +
          '<div class="head-stat head-stat-level"><span class="head-stat-ic">' + ICON("trophy", 22) + '</span><div><strong>Level ' + lvl.level + " · " + lvl.title + '</strong><small>' + fmt(st.xp) + " total XP</small></div></div>" +
        "</div>" +
        '<div class="stat-grid">' +
          '<div class="stat-card stat-level">' +
            '<div class="sl-top"><span class="kicker kicker-on-dark">Level ' + lvl.level + '</span><span class="rank-pill">' + lvl.title + "</span></div>" +
            '<strong class="stat-big">' + fmt(st.xp) + " <small>XP</small></strong>" +
            bar(lvl.pct, "bar-on-dark") +
            '<small class="stat-foot">' + lvl.into + " / " + lvl.span + " XP to Level " + (lvl.level + 1) + "</small>" +
          "</div>" +
          '<div class="stat-card"><span class="stat-ic" style="' + themeVars("sky") + '">' + ICON("bookOpen", 21) + '</span><strong class="stat-big">' + fmt(st.totals.answered) + '</strong><span class="stat-label">Questions answered</span><small class="stat-foot">' + overall.startedTopics + " of " + BANK.stats.totalTopics + " topics explored</small></div>" +
          '<div class="stat-card"><span class="stat-ic" style="' + themeVars("mint") + '">' + ICON("target", 21) + '</span><strong class="stat-big">' + overall.accuracy + '%</strong><span class="stat-label">Overall accuracy</span><small class="stat-foot">' + st.totals.sessions + " " + U.plural(st.totals.sessions, "session") + " completed</small></div>" +
          '<div class="stat-card"><span class="stat-ic" style="' + themeVars("coral") + '">' + ICON("flame", 21) + '</span><strong class="stat-big">' + st.streak.count + ' <small>' + U.plural(st.streak.count, "day") + '</small></strong><span class="stat-label">Current streak</span><small class="stat-foot">Best streak: ' + st.streak.best + " " + U.plural(st.streak.best, "day") + "</small></div>" +
        "</div>" +
        '<div class="dash-grid">' +
          '<section class="panel chart-panel">' +
            '<div class="panel-head"><div><span class="kicker">Learning pulse</span><h2>Last 7 days</h2></div><span class="xp-total-pill">' + ICON("bolt", 15) + " " + fmt(weekTotal) + " XP</span></div>" +
            '<div class="xp-chart" role="img" aria-label="XP earned on each of the last 7 days">' + bars + "</div>" +
            '<p class="chart-note">' + (weekTotal > 0 ? "Best day: " + esc(S.prettyDate(bestDay.key)) + " with " + bestDay.xp + " XP. " : "No XP yet this week — one Sprint will light this chart up. ") + '<button type="button" class="text-link" data-action="go-learn">Start a session ' + ICON("arrow-right", 14) + "</button></p>" +
          "</section>" +
          '<section class="panel mastery-panel">' +
            '<div class="panel-head"><div><span class="kicker">Subject mastery</span><h2>Year ' + year + " at a glance</h2></div></div>" +
            '<div class="mastery-list">' + masteryRows + "</div>" +
          "</section>" +
        "</div>" +
        '<div class="dash-grid dash-grid-league">' +
          '<section class="panel league-panel">' +
            '<div class="panel-head"><div><span class="kicker">Weekly league</span><h2>This week\'s top learners</h2></div><span class="preview-pill">Sample rivals</span></div>' +
            '<p class="league-sub">' + (me.rank <= 3 ? "You\'re in the promotion zone — " + ICON("sparkles", 13) + " nice work!" : "Top 3 move up. You\'re #" + me.rank + " with " + fmt(me.xp) + " XP — keep climbing.") + " Rivals are demo data for now.</p>" +
            '<div class="league-list">' + leagueHTML(st) + "</div>" +
          "</section>" +
          '<section class="panel badges-panel">' +
            '<div class="panel-head"><div><span class="kicker">Badges</span><h2>Little milestones</h2></div><span class="section-note">' + st.badges.length + " / " + DATA.badges.length + " unlocked</span></div>" +
            '<div class="badge-grid">' + badgeCards + "</div>" +
          "</section>" +
        "</div>" +
        '<section class="panel sessions-panel">' +
          '<div class="panel-head"><div><span class="kicker">Recent sessions</span><h2>Your latest wins</h2></div></div>' +
          '<div class="session-list">' + sessionRows + "</div>" +
        "</section>" +
      "</div>"
    );
  }

  /* ---------- settings & modals ---------- */
  function openSettings() {
    const st = state();
    U.openModal({
      className: "modal-sm modal-settings",
      label: "Settings",
      html:
        '<div class="settings-head"><span class="kicker">Settings</span><h3>Make Revora yours</h3><p>Everything is stored on this device only.</p></div>' +
        '<label class="field-label" for="set-name">Your name</label>' +
        '<div class="inline-field"><input id="set-name" class="text-input" maxlength="24" placeholder="Learner" value="' + esc(st.profile.name) + '"><button type="button" class="btn btn-primary btn-sm" id="set-name-save">Save</button></div>' +
        '<label class="field-label" for="set-year">Your year</label>' +
        '<select id="set-year" class="text-input select-input">' + S.YEARS.map(function (y) {
          return '<option value="' + y + '"' + (Number(st.profile.year) === y ? " selected" : "") + ">Year " + y + " · " + S.YEAR_INFO[y].stage + " (ages " + S.YEAR_INFO[y].ages + ")</option>";
        }).join("") + "</select>" +
        '<div class="setting-row"><div><strong>Sound effects</strong><small>Gentle chimes for correct answers and wins.</small></div><button type="button" class="toggle ' + (st.settings.sound ? "on" : "") + '" id="set-sound" role="switch" aria-checked="' + !!st.settings.sound + '" aria-label="Sound effects"><span></span></button></div>' +
        '<div class="setting-row"><div><strong>Reduce motion</strong><small>Turn off extra animations and confetti.</small></div><button type="button" class="toggle ' + (st.settings.reduceMotion ? "on" : "") + '" id="set-motion" role="switch" aria-checked="' + !!st.settings.reduceMotion + '" aria-label="Reduce motion"><span></span></button></div>' +
        '<div class="settings-about"><strong>Revora preview</strong><p>' + fmt(BANK.stats.totalQuestions) + " questions · " + BANK.stats.totalTopics + " topics · Years 7–11. Rewards are a preview and are not yet fulfilled. No account is needed.</p></div>" +
        '<button type="button" class="btn btn-outline btn-block" id="set-access" style="margin-bottom:10px">' + ICON("sliders", 16) + " Accessibility, theme & reading options</button>" +
        '<button type="button" class="btn btn-danger-ghost btn-block" id="set-reset">' + ICON("rotate", 16) + " Reset all progress</button>",
      onMount: function (dialog) {
        const accessBtn = U.$("#set-access", dialog);
        if (accessBtn) accessBtn.addEventListener("click", function () { U.closeModal(); app().go("access"); });
        const nameInput = U.$("#set-name", dialog);
        U.$("#set-name-save", dialog).addEventListener("click", function () {
          st.profile.name = nameInput.value.trim().slice(0, 24);
          S.saveState(st);
          U.closeModal();
          app().refresh();
          U.toast("Name saved.", { icon: "check" });
        });
        nameInput.addEventListener("keydown", function (e) {
          if (e.key === "Enter") U.$("#set-name-save", dialog).click();
        });
        U.$("#set-year", dialog).addEventListener("change", function (e) {
          const y = Number(e.target.value);
          if (!S.YEARS.includes(y)) return;
          st.profile.year = y;
          app().ui.highlightTopic = null;
          S.saveState(st);
          U.closeModal();
          app().go("learn");
          U.toast("Switched to Year " + y + ".", { icon: "calendar" });
        });
        U.$("#set-sound", dialog).addEventListener("click", function (e) {
          st.settings.sound = !st.settings.sound;
          S.saveState(st);
          e.currentTarget.classList.toggle("on", st.settings.sound);
          e.currentTarget.setAttribute("aria-checked", st.settings.sound ? "true" : "false");
          app().applySettings();
          if (st.settings.sound) U.sound("correct");
        });
        U.$("#set-motion", dialog).addEventListener("click", function (e) {
          st.settings.reduceMotion = !st.settings.reduceMotion;
          S.saveState(st);
          e.currentTarget.classList.toggle("on", st.settings.reduceMotion);
          e.currentTarget.setAttribute("aria-checked", st.settings.reduceMotion ? "true" : "false");
          app().applySettings();
        });
        U.$("#set-reset", dialog).addEventListener("click", function () {
          U.confirmDialog({
            title: "Reset all progress?", danger: true, icon: "rotate",
            text: "This clears your XP, points, streak, badges and vouchers on this device. It cannot be undone.",
            confirmLabel: "Reset everything", cancelLabel: "Keep my progress",
            onConfirm: function () { app().resetProgress(); }
          });
        });
      }
    });
  }

  function openRedeem(rewardId) {
    const st = state();
    const r = DATA.rewards.find(function (x) { return x.id === rewardId; });
    if (!r) return;
    const can = st.coins >= r.cost;
    const after = st.coins - r.cost;
    U.openModal({
      className: "modal-sm",
      label: "Redeem " + r.title,
      html:
        '<div class="redeem-modal">' +
          '<span class="brand-tile brand-tile-lg" style="background:' + r.bg + ';color:' + r.fg + '">' + esc(r.mark) + "</span>" +
          '<span class="kicker">' + (can ? "Redeem reward" : "Keep earning") + "</span>" +
          "<h3>" + esc(r.title) + "</h3>" +
          "<p>" + esc(r.detail) + "</p>" +
          '<div class="rm-rows">' +
            '<div><span>Cost</span><strong>' + fmt(r.cost) + " pts</strong></div>" +
            '<div><span>Your balance</span><strong>' + fmt(st.coins) + " pts</strong></div>" +
            (can ? '<div><span>Balance after</span><strong>' + fmt(after) + " pts</strong></div>" : '<div><span>You still need</span><strong>' + fmt(r.cost - st.coins) + " pts</strong></div>") +
          "</div>" +
          '<div class="rm-note">' + ICON("info", 16) + " <span>Preview mode: no real voucher is purchased yet. Redeeming now creates a sample code so you can test the full flow.</span></div>" +
          '<div class="rm-actions">' +
            '<button type="button" class="btn btn-ghost" data-rm-cancel>' + (can ? "Cancel" : "Close") + "</button>" +
            (can ? '<button type="button" class="btn btn-primary" data-rm-confirm>Confirm redemption</button>' : '<button type="button" class="btn btn-primary" data-rm-learn>Earn more points</button>') +
          "</div>" +
        "</div>",
      onMount: function (dialog) {
        U.$("[data-rm-cancel]", dialog).addEventListener("click", U.closeModal);
        const learn = U.$("[data-rm-learn]", dialog);
        if (learn) learn.addEventListener("click", function () { U.closeModal(); app().go("learn"); });
        const confirm = U.$("[data-rm-confirm]", dialog);
        if (confirm) confirm.addEventListener("click", function () {
          const entry = S.redeemReward(st, r);
          if (!entry) { U.closeModal(); return; }
          U.sound("coin");
          U.confetti();
          U.openModal({
            className: "modal-sm", label: "Preview voucher",
            html: '<div class="redeem-success"><span class="rs-ic">' + ICON("check", 30) + '</span><span class="kicker">Preview voucher</span><h3>' + esc(entry.title) + '</h3><p>Your sample voucher is ready to try out. Real voucher codes are not connected yet.</p><div class="voucher-code"><code>' + esc(entry.code) + '</code><button type="button" class="btn btn-primary btn-sm" data-action="copy-code" data-code="' + esc(entry.code) + '">' + ICON("copy", 14) + ' Copy</button></div><div class="rs-balance"><span>New balance</span><strong>' + fmt(st.coins) + ' pts</strong></div><button type="button" class="btn btn-primary btn-block" data-voucher-done>Done</button></div>',
            onMount: function (d2) {
              U.$("[data-voucher-done]", d2).addEventListener("click", function () { U.closeModal(); app().refresh(); });
            }
          });
          app().refresh();
        });
      }
    });
  }

  /* ---------- search ---------- */
  function searchResultsHTML(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return "";
    const tokens = q.split(/\s+/).filter(Boolean);
    const results = BANK.topics.filter(function (t) {
      const hay = (t.name + " " + t.unit + " " + t.subjectName + " year " + t.year).toLowerCase();
      return tokens.every(function (tok) { return hay.includes(tok); });
    }).slice(0, 8);
    if (!results.length) {
      return '<div class="sr-empty">No topics match “' + esc(query) + '”. Try “fractions”, “Macbeth” or “cells”.</div>';
    }
    return '<div class="sr-label">Topics</div>' + results.map(function (t) {
      const subj = BANK.subjects[t.subject];
      return '<button type="button" class="sr-item" data-action="open-topic" data-year="' + t.year + '" data-subject="' + t.subject + '" data-topic="' + esc(t.id) + '">' +
        '<span class="sr-ic" style="' + themeVars(subj.theme) + '">' + ICON(subj.icon, 18) + '</span>' +
        '<span class="sr-text"><strong>' + esc(t.name) + '</strong><small>' + esc(t.subjectName) + " · Year " + t.year + " · " + t.count + ' questions</small></span>' +
        ICON("arrow-up-right", 15) +
      "</button>";
    }).join("");
  }

  window.RevoraViews = {
    renderChrome, openOnboarding, renderHome, renderLearn, topicsHTML, renderRewards,
    renderProgress, openSettings, openRedeem, searchResultsHTML
  };
})();
