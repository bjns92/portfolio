/* ==========================================================
   Sumit Kumar Baranwal — Portfolio Interactions
   Pure vanilla JS, zero dependencies, GitHub Pages ready
   ========================================================== */

(function () {
  "use strict";

  // 1. Typed Hero Tagline
  const typedEl = document.getElementById("typedText");
  const phrases = [
    "Founder, RatNawn Tech & TechRelieve",
    "Co-Founder, WorthyLeads",
    "Building RNCalis — AI Voice & Outreach",
    "Applied AI & Product Builder (~9 yrs)"
  ];

  if (typedEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 48);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 24);
      }
    };
    tick();
  } else if (typedEl) {
    typedEl.textContent = phrases[0];
  }

  // 2. Mobile Sidebar Drawer
  const sidebar = document.getElementById("sidebar");
  const mobileToggle = document.getElementById("mobileToggle");
  const backdrop = document.getElementById("sidebarBackdrop");
  const navLinks = Array.from(document.querySelectorAll(".sidebar-nav .nav-link"));

  const closeSidebar = () => {
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("open");
    mobileToggle?.setAttribute("aria-expanded", "false");
  };

  mobileToggle?.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    backdrop?.classList.toggle("open", isOpen);
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  backdrop?.addEventListener("click", closeSidebar);
  navLinks.forEach((link) => link.addEventListener("click", closeSidebar));

  // 3. Active Section Scroll Spy
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // 4. Reveal-on-Scroll Animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // 5. Animated Stat Counters
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = prefix + val.toLocaleString("en-IN") + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && counters.length) {
    const cObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cObs.observe(c));
  }

  // 6. Ventures Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const ventureCards = document.querySelectorAll(".venture-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      ventureCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 7. Venture Detail Modal
  const ventureData = {
    rncalis: {
      badge: "Product of RatNawn Tech Private Limited",
      title: "RNCalis",
      summary:
        "AI voice and customer outreach platform built for practical sales and operations workflows — with a primary focus on NBFCs, digital lenders, loan DSAs, real estate, education, and service businesses.",
      bullets: [
        "Inbound and outbound AI voice conversations, including conversations in Indian languages.",
        "Lead qualification using questions configured for each customer's workflow.",
        "WhatsApp and email follow-ups to carry conversations forward.",
        "Captures both call summaries AND structured parameters alongside lead scores, recordings, and transcripts.",
        "Shared dashboard for conversations, outcomes, and human handoffs."
      ],
      url: "https://rncalis.in",
      urlLabel: "Visit rncalis.in"
    },
    worthyleads: {
      badge: "Co-Founded Marketplace",
      title: "WorthyLeads",
      summary:
        "A neutral, zero-commission Indian marketplace where buyers describe what they need once and up to 5 checked professionals can call them.",
      bullets: [
        "Covers Accounting, Taxation & Audit (42 services), Compliance & Legal (7 services), and Home & Building (8 services).",
        "Free for buyers to post requests, verified via WhatsApp code before professionals see the lead.",
        "Professionals display verification badges (Phone, GSTIN, Udyam, Bar Council) and pay via tokens only for leads they open.",
        "Public 14-business-day token-return protection policy for fake, unreachable, or duplicate contacts.",
        "Zero booking fee and zero commission on completed work."
      ],
      url: "https://www.worthyleads.in",
      urlLabel: "Visit worthyleads.in"
    },
    saralrojgar: {
      badge: "Product of RatNawn Tech Private Limited",
      title: "Saral Rojgar",
      summary:
        "A mobile-first local hiring platform designed for everyday India — simplifying connections between blue-collar / grey-collar workers and small & medium businesses.",
      bullets: [
        "Available on Android (Google Play, 1K+ downloads) and iOS (Apple App Store).",
        "Hindi support and simple WhatsApp-assisted communication for first-time digital users.",
        "Publicly listed adoption on saralrojgar.com: 2,000+ active workers and 500+ businesses (Surat launch, 2026).",
        "Built for local, frontline, and growing employers needing quick candidate discovery."
      ],
      url: "https://saralrojgar.com",
      urlLabel: "Visit saralrojgar.com"
    },
    ratnawnai: {
      badge: "Product of RatNawn Tech Private Limited",
      title: "RatNawnAI Creative",
      summary:
        "Generative AI creative production platform helping fashion, apparel, and e-commerce brands turn product photographs into scalable campaign assets.",
      bullets: [
        "AI model photoshoots, lifestyle product imagery, and background generation.",
        "AI reels and image-to-video workflows for marketplaces and social channels.",
        "Bulk image processing and product data / catalogue content automation.",
        "Listed on Google Play under the RatNawn / TechRelieve developer portfolio."
      ],
      url: "https://ratnawnai.com",
      urlLabel: "Visit ratnawnai.com"
    },
    techrelieve: {
      badge: "Separate Business Founded by Sumit",
      title: "TechRelieve",
      summary:
        "AI consulting and custom technology development partner helping startups, SMEs, and enterprises build practical AI, automation, and cloud-native software.",
      bullets: [
        "Generative AI implementation, RAG applications, and intelligent workflow automation.",
        "Custom web, SaaS, and mobile application development.",
        "System integrations and DevOps / cloud-native deployments.",
        "Operates separately from RatNawn Tech Private Limited."
      ],
      url: "https://techrelieve.ai",
      urlLabel: "Visit techrelieve.ai"
    }
  };

  const modal = document.getElementById("ventureModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const modalOverlay = document.getElementById("modalOverlay");

  const openModal = (key) => {
    const item = ventureData[key];
    if (!item || !modal || !modalBody) return;
    modalBody.innerHTML = `
      <span class="pill pill-accent">${item.badge}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <ul>${item.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      <a class="btn btn-primary" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.urlLabel} &rarr;</a>
    `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-venture]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.venture));
  });
  modalClose?.addEventListener("click", closeModal);
  modalOverlay?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeSidebar();
    }
  });

  // 8. Copy-to-Clipboard Mini Buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = orig), 1400);
      } catch {
        btn.textContent = "Copy manually";
      }
    });
  });

  // 9. Contact Form (Static-Site Mailto Fallback / Ready for Formspree)
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cfName").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const subject = document.getElementById("cfSubject").value.trim() || "Portfolio Inquiry";
    const message = document.getElementById("cfMessage").value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:info@ratnawnai.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    statusEl.textContent = "Opening your email app with a pre-filled message to info@ratnawnai.com.";
  });

  // 10. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
