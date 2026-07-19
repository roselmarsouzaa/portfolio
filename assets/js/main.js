/* ==========================================================================
   main.js — Navegação, header, ripple e cursor personalizado
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Header: sombra/blur ao rolar + link ativo
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".header");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);

    let currentId = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 140;
      if (window.scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Menu mobile
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinksWrap = document.querySelector(".nav-links");

  if (navToggle && navLinksWrap) {
    const closeMenu = () => {
      navLinksWrap.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navLinksWrap.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    navLinksWrap.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    window.addEventListener("scroll", () => {
      if (navLinksWrap.classList.contains("is-open")) {
        closeMenu();
      }
    }, { passive: true });

    window.addEventListener("resize", closeMenu);
  }

  /* ------------------------------------------------------------------------
     Botão ripple
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (event) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);

      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

      this.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  /* ------------------------------------------------------------------------
     Cursor personalizado (somente dispositivos com hover fino)
     ------------------------------------------------------------------------ */
  const supportsFineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (supportsFineHover) {
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.append(dot, ring);

    let ringX = 0, ringY = 0, targetX = 0, targetY = 0;

    window.addEventListener("mousemove", (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.left = `${targetX}px`;
      dot.style.top = `${targetY}px`;
    });

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    document.querySelectorAll("a, button, .skill-card, .project-card, .about-card, .contact-card").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("is-active"));
      el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
    });
  }

  /* ------------------------------------------------------------------------
     Ano do copyright
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
