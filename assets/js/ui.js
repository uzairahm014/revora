/* Revora UI helpers: escaping, icons, modals, toasts, sound and confetti. */
(function () {
  "use strict";

  const Icons = window.RevoraIcons;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function icon(name, size, cls) { return Icons.get(name, size || 20, cls || ""); }
  function fmt(n) { return Number(n || 0).toLocaleString("en-GB"); }
  function initials(name, fallback) {
    const n = String(name || "").trim();
    if (!n) return fallback || "R";
    return n.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function plural(n, one, many) { return n === 1 ? one : (many || one + "s"); }
  function statClass(status) {
    return status === "mastered" ? "is-mastered" : (status === "building" ? "is-building" : "is-new");
  }

  /* ---------- toasts ---------- */
  function toast(message, opts) {
    const root = $("#toasts");
    if (!root) return;
    const o = opts || {};
    const el = document.createElement("div");
    el.className = "toast " + (o.type === "coin" ? "toast-coin" : o.type === "warn" ? "toast-warn" : "");
    el.setAttribute("role", "status");
    el.innerHTML = (o.icon ? '<span class="toast-ic">' + icon(o.icon, 18) + "</span>" : "") + "<span>" + esc(message) + "</span>";
    root.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("in"); });
    setTimeout(function () {
      el.classList.remove("in");
      setTimeout(function () { el.remove(); }, 280);
    }, o.duration || 3200);
  }

  /* ---------- modal ---------- */
  let modalState = null;

  function lockScroll(lock) {
    document.documentElement.classList.toggle("no-scroll", !!lock);
  }

  function openModal(opts) {
    const root = $("#modal-root");
    if (!root) return null;
    if (modalState && modalState.onClose) modalState.onClose();
    const o = opts || {};
    const dismissible = o.dismissible !== false;
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-backdrop>' +
        '<div class="modal ' + (o.className || "") + '" role="dialog" aria-modal="true" aria-label="' + esc(o.label || "Dialog") + '" tabindex="-1">' +
          (dismissible ? '<button class="modal-x icon-btn" type="button" data-close-modal aria-label="Close">' + icon("x", 20) + "</button>" : "") +
          o.html +
        "</div>" +
      "</div>";
    root.classList.add("is-open");
    lockScroll(true);
    modalState = { onClose: o.onClose || null, dismissible: dismissible, previousFocus: document.activeElement };
    const backdrop = $("[data-modal-backdrop]", root);
    if (dismissible) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeModal();
      });
      $$("[data-close-modal]", root).forEach(function (btn) {
        btn.addEventListener("click", function () { closeModal(); });
      });
    }
    if (typeof o.onMount === "function") o.onMount(root.firstElementChild);
    const dialog = $(".modal", root);
    const focusable = dialog ? $("input:not([type=hidden]), select, textarea, button:not(.modal-x), [tabindex='0']", dialog) : null;
    if (dialog) {
      requestAnimationFrame(function () {
        if (focusable && !o.noAutoFocus) focusable.focus({ preventScroll: true });
        else dialog.focus({ preventScroll: true });
      });
    }
    return dialog;
  }

  function closeModal() {
    const root = $("#modal-root");
    if (!root) return;
    const st = modalState;
    modalState = null;
    root.classList.remove("is-open");
    root.innerHTML = "";
    lockScroll(false);
    if (st && st.onClose) st.onClose();
    if (st && st.previousFocus && document.body.contains(st.previousFocus)) {
      try { st.previousFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
  }

  function isModalOpen() { return !!modalState; }
  function handleModalEscape() {
    if (modalState && modalState.dismissible) { closeModal(); return true; }
    return false;
  }

  function confirmDialog(opts) {
    const o = opts || {};
    let confirmed = false;
    openModal({
      className: "modal-sm",
      label: o.title || "Confirm",
      onClose: function () { if (!confirmed && typeof o.onCancel === "function") o.onCancel(); },
      html:
        '<div class="confirm-body">' +
          '<div class="confirm-ic ' + (o.danger ? "danger" : "") + '">' + icon(o.icon || (o.danger ? "trash" : "info"), 24) + "</div>" +
          "<h3>" + esc(o.title || "Are you sure?") + "</h3>" +
          "<p>" + esc(o.text || "") + "</p>" +
          '<div class="confirm-actions">' +
            '<button class="btn btn-ghost" type="button" data-confirm-cancel>' + esc(o.cancelLabel || "Cancel") + "</button>" +
            '<button class="btn ' + (o.danger ? "btn-danger" : "btn-primary") + '" type="button" data-confirm-ok>' + esc(o.confirmLabel || "Confirm") + "</button>" +
          "</div>" +
        "</div>",
      onMount: function (dialog) {
        $("[data-confirm-cancel]", dialog).addEventListener("click", closeModal);
        $("[data-confirm-ok]", dialog).addEventListener("click", function () {
          confirmed = true;
          closeModal();
          if (typeof o.onConfirm === "function") o.onConfirm();
        });
      }
    });
  }

  /* ---------- sound (tiny Web Audio synth, no files) ---------- */
  let audioCtx = null;
  let soundEnabled = function () { return true; };
  function setSoundEnabled(fn) { soundEnabled = fn; }

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try { audioCtx = new Ctx(); } catch (e) { audioCtx = null; }
    return audioCtx;
  }

  function tone(ctx, freq, start, dur, type, gain) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(start); osc.stop(start + dur + 0.02);
  }

  function sound(kind) {
    try {
      if (!soundEnabled()) return;
      const ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const t = ctx.currentTime + 0.01;
      if (kind === "correct") {
        tone(ctx, 659.25, t, 0.12, "triangle", 0.07);
        tone(ctx, 880, t + 0.085, 0.17, "triangle", 0.07);
      } else if (kind === "wrong") {
        tone(ctx, 246.94, t, 0.16, "sine", 0.06);
        tone(ctx, 196, t + 0.09, 0.2, "sine", 0.05);
      } else if (kind === "finish") {
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          tone(ctx, f, t + i * 0.09, 0.26, "triangle", 0.075);
        });
      } else if (kind === "coin") {
        tone(ctx, 987.77, t, 0.09, "square", 0.025);
        tone(ctx, 1318.5, t + 0.07, 0.16, "square", 0.025);
      } else if (kind === "boss") {
        tone(ctx, 130.81, t, 0.22, "sawtooth", 0.04);
        tone(ctx, 98, t + 0.12, 0.26, "sawtooth", 0.035);
      } else if (kind === "tick") {
        tone(ctx, 880, t, 0.05, "sine", 0.025);
      }
    } catch (e) { /* audio is optional */ }
  }

  /* ---------- confetti ---------- */
  let confettiRunning = false;
  function reducedMotion() {
    return document.documentElement.classList.contains("reduce-motion") ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function confetti() {
    const canvas = $("#confetti-canvas");
    if (!canvas || reducedMotion() || confettiRunning) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    confettiRunning = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ["#C8F65A", "#FF7A59", "#93D7F5", "#FFD05B", "#B8A4FF", "#FFA6BF", "#111713"];
    const pieces = [];
    function burst(x, y, angle, spread, count, power) {
      for (let i = 0; i < count; i++) {
        const a = angle + (Math.random() - 0.5) * spread;
        const v = power * (0.55 + Math.random() * 0.65);
        pieces.push({
          x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          w: 6 + Math.random() * 7, h: 8 + Math.random() * 8,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.25,
          life: 1, round: Math.random() < 0.25
        });
      }
    }
    burst(W * 0.5, H * 0.36, -Math.PI / 2, Math.PI * 1.15, 70, 15);
    burst(W * 0.08, H * 0.75, -Math.PI / 3.2, 0.7, 38, 17);
    burst(W * 0.92, H * 0.75, -Math.PI + Math.PI / 3.2, 0.7, 38, 17);
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, W, H);
      let alive = 0;
      pieces.forEach(function (p) {
        p.vy += 0.38;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (elapsed > 1700) p.life -= 0.025;
        if (p.life > 0 && p.y < H + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2); ctx.fill(); }
          else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.55 + Math.abs(Math.cos(p.rot)) * 0.45));
          ctx.restore();
        }
      });
      if (alive > 0 && elapsed < 4200) requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, W, H); confettiRunning = false; }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- misc ---------- */
  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    if (s < 60) return s + "s";
    const m = Math.floor(s / 60), r = s % 60;
    return m + "m " + r + "s";
  }
  function clock(sec) {
    const s = Math.max(0, Math.ceil(sec || 0));
    const m = Math.floor(s / 60), r = s % 60;
    return m + ":" + String(r).padStart(2, "0");
  }
  function scrollTop() {
    const el = $("#view-scroll");
    if (el) el.scrollTo({ top: 0, behavior: "auto" });
    else window.scrollTo(0, 0);
  }
  function vibrate(pattern) {
    try { if (navigator.vibrate && !reducedMotion()) navigator.vibrate(pattern); } catch (e) { /* noop */ }
  }

  window.RevoraUI = {
    $, $$, esc, icon, fmt, initials, plural, statClass,
    toast, openModal, closeModal, isModalOpen, handleModalEscape, confirmDialog, lockScroll,
    setSoundEnabled, sound, confetti, reducedMotion, formatDuration, clock, scrollTop, vibrate
  };
})();
