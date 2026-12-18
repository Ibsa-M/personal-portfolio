document.documentElement.classList.add("js");

(function initTheme() {
  try {
    const root = document.documentElement;
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    let savedTheme = null;
    try { savedTheme = localStorage.getItem("theme"); } catch (_) { }

    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : preferred;
    root.dataset.theme = initialTheme;

    function updateToggle(theme) {
      const dark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }

    updateToggle(initialTheme);
    toggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      updateToggle(nextTheme);
      try { localStorage.setItem("theme", nextTheme); } catch (_) { }
    });
  } catch (_) { }
})();

(function initMotionPreference() {
  try {
    const root = document.documentElement;
    const osReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let saved = null;
    try { saved = localStorage.getItem("animations"); } catch (_) { }

    const initialMotion = saved === "on" || saved === "off" ? saved : (osReduced ? "off" : "on");
    root.dataset.motion = initialMotion;

    const btn = document.getElementById("motion-toggle");
    if (!btn) return;

    function syncButton(state) {
      const on = state === "on";
      btn.setAttribute("aria-pressed", String(!on));
      btn.textContent = on ? "Pause animations" : "Play animations";
    }

    syncButton(initialMotion);
    btn.addEventListener("click", () => {
      const next = root.dataset.motion === "on" ? "off" : "on";
      root.dataset.motion = next;
      syncButton(next);
      try { localStorage.setItem("animations", next); } catch (_) { }
      window.dispatchEvent(new CustomEvent("motionchange", { detail: { motion: next } }));
    });
  } catch (_) { }
})();

function initTypingTagline() {
  try {
    const target = document.getElementById("typing-text");
    if (!target) return;

    const phrases = [
      "Backend Developer (Node.js & FastAPI)",
      "AI Engineer",
      "Building AI-Powered & Agentic Systems"
    ];
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = true;
    let timerId = null;

    function clearTimer() {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    }

    function isMotionOn() {
      return document.documentElement.dataset.motion !== "off";
    }

    function schedule(delay) {
      clearTimer();
      if (!isMotionOn() || document.hidden) return;
      timerId = setTimeout(tick, delay);
    }

    function tick() {
      if (!isMotionOn() || document.hidden) {
        clearTimer();
        return;
      }
      const current = phrases[phraseIndex];
      if (deleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          schedule(320);
          return;
        }
        schedule(30);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          deleting = true;
          schedule(1600);
          return;
        }
        schedule(55);
      }
    }

    function syncState() {
      clearTimer();
      if (!isMotionOn()) {
        phraseIndex = 0;
        charIndex = phrases[0].length;
        deleting = true;
        target.textContent = phrases[0];
        return;
      }
      if (!document.hidden) {
        schedule(1600);
      }
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearTimer();
      else if (isMotionOn()) schedule(600);
    });
    window.addEventListener("motionchange", syncState);
    syncState();
  } catch (_) { }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTypingTagline, { once: true });
} else {
  initTypingTagline();
}

(function initMenu() {
  try {
    const button = document.getElementById("menu-toggle");
    const menu = document.getElementById("nav-links");
    if (!button || !menu) return;

    function setOpen(open) {
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      menu.classList.toggle("open", open);
    }

    button.addEventListener("click", () => {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setOpen(false);
        button.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && menu.classList.contains("open")) {
        setOpen(false);
      }
    }, { passive: true });
  } catch (_) { }
})();

(function initReveal() {
  try {
    const els = [...document.querySelectorAll(".reveal")];
    if (!els.length) return;
    if ("IntersectionObserver" in window && document.documentElement.dataset.motion !== "off") {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      els.forEach((el) => observer.observe(el));
    } else {
      els.forEach((el) => el.classList.add("is-visible"));
    }
    window.addEventListener("motionchange", () => {
      if (document.documentElement.dataset.motion === "off") {
        els.forEach((el) => el.classList.add("is-visible"));
      }
    });
  } catch (_) { }
})();

(function initActiveNav() {
  try {
    const links = [...document.querySelectorAll(".nav-links a")];
    const sections = [...document.querySelectorAll("main section[id]")];
    if (!("IntersectionObserver" in window) || !links.length || !sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  } catch (_) { }
})();

(function initHeroConstellation() {
  try {
    const canvas = document.getElementById("hero-constellation");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let rafId = 0;
    let resizeTimer = 0;
    let dots = [];

    function isEnabled() {
      return window.innerWidth >= 768 && document.documentElement.dataset.motion !== "off" && !document.hidden;
    }

    function buildDots() {
      const count = Math.min(36, Math.max(12, Math.floor((width * height) / 28000)));
      dots = [];
      for (let i = 0; i < count; i += 1) {
        dots.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.00045,
          vy: (Math.random() - 0.5) * 0.00045
        });
      }
    }

    function resize() {
      if (window.innerWidth < 768 || document.documentElement.dataset.motion === "off") {
        cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
      if (!rafId && isEnabled()) rafId = requestAnimationFrame(draw);
    }

    function draw() {
      if (!isEnabled()) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const dark = document.documentElement.dataset.theme === "dark";
      const dotColor = dark ? "rgba(120, 168, 255, 0.35)" : "rgba(24, 90, 219, 0.25)";
      const lineColor = dark ? "rgba(120, 168, 255, 0.14)" : "rgba(24, 90, 219, 0.10)";

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > 1) d.vx *= -1;
        if (d.y < 0 || d.y > 1) d.vy *= -1;
        const px = d.x * width;
        const py = d.y * height;

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < dots.length; j += 1) {
          const o = dots[j];
          const dx = px - o.x * width;
          const dy = py - o.y * height;
          if (dx * dx + dy * dy < 15000) {
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(o.x * width, o.y * height);
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
      });
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
      }, { passive: true });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (isEnabled() && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    window.addEventListener("motionchange", () => {
      if (isEnabled()) resize();
      else {
        cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });

    resize();
  } catch (_) { }
})();

(function initFilters() {
  try {
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const buttons = [...group.querySelectorAll(".filter-chip")];
      const targetId = group.getAttribute("data-filter-group");
      const container = document.getElementById(targetId);
      if (!container || !buttons.length) return;
      const items = [...container.querySelectorAll("[data-filter-item]")];

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const filter = btn.getAttribute("data-filter");
          buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
          items.forEach((item) => {
            const cats = (item.getAttribute("data-category") || "").split(/\s+/);
            item.hidden = filter !== "all" && !cats.includes(filter);
          });
        });
      });
    });
  } catch (_) { }
})();

(function initContactForm() {
  try {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    if (!form || !statusEl) return;

    const endpoint = (window.FORMSPREE_ENDPOINT || "").trim();
    if (endpoint) form.setAttribute("action", endpoint);

    function showStatus(message, type, showFallback) {
      statusEl.hidden = false;
      statusEl.className = "form-status " + (type === "error" ? "is-error" : "is-success");
      statusEl.textContent = "";
      const p = document.createElement("p");
      p.style.margin = "0";
      p.textContent = message;
      statusEl.appendChild(p);

      if (showFallback) {
        const SVG_NS = "http://www.w3.org/2000/svg";
        const makeSvg = (pathD) => {
          const svg = document.createElementNS(SVG_NS, "svg");
          svg.setAttribute("aria-hidden", "true");
          svg.setAttribute("viewBox", "0 0 24 24");
          svg.setAttribute("fill", "none");
          svg.setAttribute("stroke", "currentColor");
          svg.setAttribute("stroke-width", "2");
          svg.setAttribute("stroke-linecap", "round");
          svg.setAttribute("stroke-linejoin", "round");
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", pathD);
          svg.appendChild(path);
          return svg;
        };

        const actions = document.createElement("div");
        actions.className = "form-fallback-actions";

        const waLink = document.createElement("a");
        waLink.className = "icon-btn";
        waLink.href = "https://wa.me/251934874799";
        waLink.target = "_blank";
        waLink.rel = "noopener noreferrer";
        waLink.setAttribute("aria-label", "Message me on WhatsApp");
        waLink.appendChild(makeSvg("M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"));

        const callLink = document.createElement("a");
        callLink.className = "icon-btn";
        callLink.href = "tel:+251934874799";
        callLink.setAttribute("aria-label", "Call me");
        callLink.appendChild(makeSvg("M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"));

        const emailLink = document.createElement("a");
        emailLink.className = "button small-button";
        emailLink.href = "mailto:magarsaibsa25@gmail.com";
        emailLink.textContent = "Email";

        actions.appendChild(callLink);
        actions.appendChild(waLink);
        actions.appendChild(emailLink);
        statusEl.appendChild(actions);
      }
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const honeypot = form.querySelector('input[name="_gotcha"]');
      if (honeypot && honeypot.value) return;

      if (!endpoint) {
        showStatus("Form not connected yet, please use WhatsApp, call, or email.", "error", true);
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        showStatus("Please fill in your name, a valid email, and your message.", "error", false);
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (response.ok) {
          form.reset();
          showStatus("Thank you! Your message has been sent.", "success", false);
        } else {
          showStatus("Could not send the message right now. Please use WhatsApp, call, or email.", "error", true);
        }
      } catch (_) {
        showStatus("Network error while sending. Please use WhatsApp, call, or email.", "error", true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  } catch (_) { }
})();

(function initLightbox() {
  try {
    const triggers = [...document.querySelectorAll("[data-lightbox-src]")];
    if (!triggers.length) return;

    const modal = document.createElement("div");
    modal.className = "lightbox";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Screenshot preview");
    modal.innerHTML =
      '<div class="lightbox-panel">' +
      '<button type="button" class="button small-button lightbox-close" aria-label="Close preview">Close ✕</button>' +
      '<img src="" alt="">' +
      '<p class="lightbox-caption"></p>' +
      "</div>";
    document.body.appendChild(modal);

    const img = modal.querySelector("img");
    const caption = modal.querySelector(".lightbox-caption");
    const closeBtn = modal.querySelector(".lightbox-close");
    let lastTrigger = null;

    function close() {
      modal.hidden = true;
      img.src = "";
      if (lastTrigger) lastTrigger.focus();
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lastTrigger = trigger;
        img.src = trigger.getAttribute("data-lightbox-src") || "";
        img.alt = trigger.getAttribute("data-lightbox-alt") || "";
        caption.textContent = trigger.getAttribute("data-lightbox-caption") || "";
        modal.hidden = false;
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) close();
    });
  } catch (_) { }
})();

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
