/**
 * Magnetic Cursor — 磁吸光标
 *
 * Improvements over the reference implementation:
 *  1. RAF-based smooth following (no CSS transition lag on position)
 *  2. Auto-detects ALL interactive elements (a, button, [data-magnetic])
 *  3. Text-cursor mode for <p>, headings
 *  4. Separate dot element for richer visuals
 *  5. Corner-bracket colour & size animate via CSS vars + classes
 *  6. Touch devices: cursor element hidden automatically
 */
(function () {
  "use strict";

  /* ── Constants ─────────────────────────────────────────── */

  const DEFAULT_SIZE   = 22;      // px – bracket square side
  const PADDING        = 16;      // px – extra space when snapping to target
  const LERP_SPEED     = 0.12;   // 0-1 lower = smoother / more lag
  const LERP_MAGNETIC  = 0.10;   // slower pull when snapped

  /* Selectors that trigger magnetic snap (bracket wraps element) */
  const MAGNETIC_SEL = [
    "a.button",
    ".site-nav a",
    ".index-chip",
    ".zodiac-preview-card",
    ".directory-index__link",
    ".detail-outline__link",
    "[data-magnetic]"
  ].join(", ");

  /* Selectors that just enlarge dot (pointer state) */
  const POINTER_SEL = [
    "a:not(.button):not(.site-nav a):not(.zodiac-preview-card):not(.index-chip)",
    "button",
    ".accordion-mark",
    ".guide-card__link",
    ".spoiler-fold summary"
  ].join(", ");

  /* Selectors that activate text-cursor mode */
  const TEXT_SEL = "p, h1, h2, h3, h4, li, span, .detail-paragraph";

  /* ── Build DOM ─────────────────────────────────────────── */

  const el = document.createElement("div");
  el.className = "mg-cursor";
  el.innerHTML =
    '<div class="mg-cursor__corner"></div>' +
    '<div class="mg-cursor__corner"></div>' +
    '<div class="mg-cursor__corner"></div>' +
    '<div class="mg-cursor__corner"></div>' +
    '<div class="mg-cursor__dot"></div>';
  document.body.appendChild(el);

  /* ── State ─────────────────────────────────────────────── */

  let mouseX = window.innerWidth  / 2;
  let mouseY = window.innerHeight / 2;
  let currX  = mouseX;
  let currY  = mouseY;

  let magnetTarget = null;   // element currently being snapped to
  let rafId        = null;

  /* ── Helpers ───────────────────────────────────────────── */

  const lerp = (a, b, t) => a + (b - a) * t;

  function setSize(w, h) {
    el.style.width  = w + "px";
    el.style.height = h + "px";
  }

  function clearStates() {
    el.classList.remove("is-magnetic", "is-pointer", "is-text");
  }

  /* ── Animation loop ────────────────────────────────────── */

  function tick() {
    const speed = magnetTarget ? LERP_MAGNETIC : LERP_SPEED;

    let targetX = mouseX;
    let targetY = mouseY;

    if (magnetTarget) {
      const rect    = magnetTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      // Pull toward element center, still following mouse slightly
      targetX = centerX + (mouseX - centerX) * 0.12;
      targetY = centerY + (mouseY - centerY) * 0.12;
    }

    currX = lerp(currX, targetX, speed);
    currY = lerp(currY, targetY, speed);

    // Use translate3d for GPU compositing
    el.style.transform =
      `translate3d(calc(${currX}px - 50%), calc(${currY}px - 50%), 0)`;

    rafId = requestAnimationFrame(tick);
  }

  /* ── Mouse tracking ────────────────────────────────────── */

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  /* ── Element interactions ──────────────────────────────── */

  function onEnterMagnetic(e) {
    magnetTarget = e.currentTarget;
    clearStates();
    el.classList.add("is-magnetic");

    const rect = magnetTarget.getBoundingClientRect();
    setSize(rect.width  + PADDING, rect.height + PADDING);
  }

  function onLeaveMagnetic() {
    magnetTarget = null;
    clearStates();
    setSize(DEFAULT_SIZE, DEFAULT_SIZE);
  }

  function onEnterPointer() {
    if (magnetTarget) return;
    clearStates();
    el.classList.add("is-pointer");
  }

  function onLeavePointer() {
    if (magnetTarget) return;
    clearStates();
  }

  function onEnterText() {
    if (magnetTarget) return;
    clearStates();
    el.classList.add("is-text");
  }

  function onLeaveText() {
    if (magnetTarget) return;
    clearStates();
  }

  /* Bind events — use event delegation via closest() for dynamic content */

  function bindAll() {
    /* Magnetic targets */
    document.querySelectorAll(MAGNETIC_SEL).forEach((el) => {
      el.addEventListener("mouseenter", onEnterMagnetic);
      el.addEventListener("mouseleave", onLeaveMagnetic);
    });

    /* Pointer targets (links, buttons not already magnetic) */
    document.querySelectorAll(POINTER_SEL).forEach((target) => {
      if (target.matches(MAGNETIC_SEL)) return; // already handled
      target.addEventListener("mouseenter", onEnterPointer);
      target.addEventListener("mouseleave", onLeavePointer);
    });

    /* Text targets */
    document.querySelectorAll(TEXT_SEL).forEach((target) => {
      if (target.matches(MAGNETIC_SEL) || target.matches(POINTER_SEL)) return;
      target.addEventListener("mouseenter", onEnterText);
      target.addEventListener("mouseleave", onLeaveText);
    });
  }

  /* Re-bind after JS has injected dynamic content */
  document.addEventListener("DOMContentLoaded", bindAll);
  /* Also bind immediately for elements already in DOM */
  if (document.readyState !== "loading") bindAll();

  /* Re-bind after dynamic renders (small delay to let JS paint) */
  window.addEventListener("load", () => {
    setTimeout(bindAll, 300);
  });

  /* ── Hide on touch devices ─────────────────────────────── */

  if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
    el.style.display = "none";
    // Restore native cursor
    const s = document.createElement("style");
    s.textContent = "*, *::before, *::after { cursor: auto !important; }";
    document.head.appendChild(s);
    return; // no RAF needed
  }

  /* ── Start ─────────────────────────────────────────────── */

  // Set initial size
  setSize(DEFAULT_SIZE, DEFAULT_SIZE);
  // Start RAF loop
  rafId = requestAnimationFrame(tick);

})();
