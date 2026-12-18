document.documentElement.classList.add("js");

(function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (_) {}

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
    try { localStorage.setItem("theme", nextTheme); } catch (_) {}
  });
})();

(function initMenu() {
  const button = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-links");
  if (!button || !menu) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    button.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    menu.classList.toggle("open", !open);
  });
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation");
      menu.classList.remove("open");
    });
  });
})();

(function initReveal() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduced) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
})();

(function initActiveNav() {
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
})();

(function initTypingTagline() {
  const target = document.getElementById("typing-text");
  if (!target) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const phrases = [
    "Backend Developer (Node.js & FastAPI)",
    "AI Engineer",
    "Building AI-Powered & Agentic Systems"
  ];
  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let deleting = true;

  function tick() {
    const current = phrases[phraseIndex];
    if (deleting) {
      charIndex -= 1;
      target.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 36);
    } else {
      charIndex += 1;
      target.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 62);
    }
  }

  setTimeout(tick, 1800);
})();

(function initHeroConstellation() {
  const canvas = document.getElementById("hero-constellation");
  if (!canvas || !canvas.getContext) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || window.innerWidth < 768) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let rafId = 0;
  const count = 28;
  const dots = [];

  function resize() {
    if (window.innerWidth < 768 || reduced.matches) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(1, Math.floor(rect.width));
    height = canvas.height = Math.max(1, Math.floor(rect.height));
  }

  for (let i = 0; i < count; i += 1) {
    dots.push({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045
    });
  }

  function draw() {
    if (window.innerWidth < 768 || reduced.matches) return;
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

  resize();
  window.addEventListener("resize", resize, { passive: true });
  rafId = requestAnimationFrame(draw);
})();

(function initFilters() {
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
})();

(function initContactForm() {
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
      const actions = document.createElement("div");
      actions.className = "form-fallback-actions";
      actions.innerHTML =
        '<a class="button small-button" href="https://wa.me/251934874799" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
        '<a class="button small-button" href="mailto:magarsaibsa25@gmail.com">Email</a>';
      statusEl.appendChild(actions);
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) return;

    if (!endpoint) {
      showStatus("Form not connected yet, please use WhatsApp or email.", "error", true);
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
        showStatus("Could not send the message right now. Please use WhatsApp or email.", "error", true);
      }
    } catch (_) {
      showStatus("Network error while sending. Please use WhatsApp or email.", "error", true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();

(function initLightbox() {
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
})();

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
