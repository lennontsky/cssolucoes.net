(function () {
  "use strict";

  const GLYPHS = ["✦", "✧", "✦", "*", "+", "·"];
  const MAX_PARTICLES = 90;
  const MOVE_THROTTLE_MS = 18;
  const MOVE_MIN_DIST_SQ = 10 * 10;
  const TOUCH_THROTTLE_MS = 34;
  const TOUCH_MIN_DIST_SQ = 16 * 16;
  const IDLE_INTERVAL_MS = 120;

  let enabled = false;
  let layerEl = null;
  let idleTimer = null;
  let hueCursor = 27;
  let lastMoveTime = 0;
  let lastX = -9999;
  let lastY = -9999;
  let lastTouchTime = 0;
  let lastTouchX = -9999;
  let lastTouchY = -9999;
  let cursorX = -9999;
  let cursorY = -9999;
  let hasPointer = false;
  const listeners = new Set();

  function hasFinePointer() {
    return typeof window.matchMedia === "function" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }

  function notify() {
    listeners.forEach((fn) => {
      try {
        fn(enabled);
      } catch (_) {
        // Ignore listener errors
      }
    });
  }

  function ensureLayer() {
    if (layerEl && layerEl.isConnected) return layerEl;
    layerEl = document.createElement("div");
    layerEl.className = "sparkle-layer";
    layerEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(layerEl);
    return layerEl;
  }

  function nextColor() {
    hueCursor = (hueCursor + 23 + Math.random() * 24) % 360;
    const hue = Math.round(hueCursor);
    const light = hue >= 210 && hue <= 265 ? 69 : 63;
    return `hsl(${hue}, 88%, ${light}%)`;
  }

  function spawnParticle(x, y, options) {
    const layer = ensureLayer();
    while (layer.childElementCount >= MAX_PARTICLES) {
      layer.firstElementChild.remove();
    }

    const opts = options || {};
    const el = document.createElement("span");
    el.className = "sparkle-particle";
    el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

    const dx = typeof opts.dx === "number" ? opts.dx : (Math.random() - 0.5) * 34;
    const dy = typeof opts.dy === "number" ? opts.dy : 14 + Math.random() * 28;
    const rot = Math.round((Math.random() - 0.5) * 110);
    const size = opts.size || (13 + Math.random() * 7).toFixed(1);
    const duration = opts.duration || 780 + Math.round(Math.random() * 260);

    el.style.left = `${Math.round(x)}px`;
    el.style.top = `${Math.round(y)}px`;
    el.style.color = nextColor();
    el.style.fontSize = `${size}px`;
    el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    el.style.setProperty("--rot", `${rot}deg`);
    el.style.animationDuration = `${duration}ms`;

    const cleanup = () => {
      if (el.isConnected) el.remove();
    };
    el.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, duration + 120);

    layer.appendChild(el);
  }

  function burst(x, y, count) {
    const total = count || 14;
    const baseAngle = Math.random() * Math.PI * 2;
    for (let i = 0; i < total; i += 1) {
      const angle = baseAngle + (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.45;
      const dist = 24 + Math.random() * 40;
      spawnParticle(x, y, {
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist + 10,
        size: (13 + Math.random() * 9).toFixed(1),
        duration: 800 + Math.round(Math.random() * 260)
      });
    }
  }

  function onPointerMove(event) {
    if (!enabled || event.pointerType === "touch") return;
    cursorX = event.clientX;
    cursorY = event.clientY;
    hasPointer = true;

    const now = performance.now();
    if (now - lastMoveTime < MOVE_THROTTLE_MS) return;

    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (dx * dx + dy * dy < MOVE_MIN_DIST_SQ) return;

    lastMoveTime = now;
    lastX = event.clientX;
    lastY = event.clientY;
    spawnParticle(event.clientX, event.clientY);
    spawnParticle(
      event.clientX + (Math.random() - 0.5) * 14,
      event.clientY + (Math.random() - 0.5) * 14,
      { size: (10 + Math.random() * 5).toFixed(1) }
    );
  }

  function onPointerDown(event) {
    if (!enabled) return;
    if (event.pointerType === "touch") {
      hasPointer = false;
      burst(event.clientX, event.clientY, 10);
      return;
    }
    cursorX = event.clientX;
    cursorY = event.clientY;
    hasPointer = true;
    burst(event.clientX, event.clientY, 14);
  }

  function onTouchMove(event) {
    if (!enabled || !event.touches || event.touches.length === 0) return;
    const touch = event.touches[0];
    const now = performance.now();
    if (now - lastTouchTime < TOUCH_THROTTLE_MS) return;

    const dx = touch.clientX - lastTouchX;
    const dy = touch.clientY - lastTouchY;
    if (dx * dx + dy * dy < TOUCH_MIN_DIST_SQ) return;

    lastTouchTime = now;
    lastTouchX = touch.clientX;
    lastTouchY = touch.clientY;
    spawnParticle(touch.clientX, touch.clientY, {
      size: (12 + Math.random() * 6).toFixed(1),
      duration: 720 + Math.round(Math.random() * 220)
    });
  }

  function onPointerLeave() {
    hasPointer = false;
  }

  function onIdleTick() {
    if (!enabled || !hasPointer || document.hidden) return;
    if (performance.now() - lastMoveTime < IDLE_INTERVAL_MS) return;
    spawnParticle(
      cursorX + (Math.random() - 0.5) * 24,
      cursorY + (Math.random() - 0.5) * 24,
      {
        dx: (Math.random() - 0.5) * 26,
        dy: 8 + Math.random() * 20,
        size: (11 + Math.random() * 7).toFixed(1),
        duration: 820 + Math.round(Math.random() * 260)
      }
    );
  }

  function enable(x, y) {
    if (hasFinePointer() && typeof x === "number" && typeof y === "number" && (x !== 0 || y !== 0)) {
      cursorX = x;
      cursorY = y;
      hasPointer = true;
    }
    if (enabled) return true;
    enabled = true;
    ensureLayer();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    idleTimer = window.setInterval(onIdleTick, IDLE_INTERVAL_MS);
    notify();
    return true;
  }

  function disable() {
    if (!enabled) return false;
    enabled = false;
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("mouseleave", onPointerLeave);
    window.removeEventListener("blur", onPointerLeave);
    if (idleTimer !== null) {
      window.clearInterval(idleTimer);
      idleTimer = null;
    }
    if (layerEl && layerEl.isConnected) {
      layerEl.remove();
    }
    layerEl = null;
    lastX = -9999;
    lastY = -9999;
    lastTouchX = -9999;
    lastTouchY = -9999;
    cursorX = -9999;
    cursorY = -9999;
    hasPointer = false;
    notify();
    return false;
  }

  function toggle() {
    return enabled ? disable() : enable();
  }

  function onChange(fn) {
    if (typeof fn === "function") listeners.add(fn);
    return () => listeners.delete(fn);
  }

  window.PortfolioSparkles = {
    enable,
    disable,
    toggle,
    burst,
    onChange,
    isEnabled: () => enabled
  };
})();
