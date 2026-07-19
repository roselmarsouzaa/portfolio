/* ==========================================================================
   animations.js — Scroll reveal, typing effect, contadores, parallax e
   partículas em Canvas
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll(".reveal, .timeline-item");

  if (revealTargets.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -60px 0px" }
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
  }

  /* ------------------------------------------------------------------------
     Typing Effect — papel/cargo no hero
     ------------------------------------------------------------------------ */
  const typingEl = document.querySelector("[data-typing]");

  if (typingEl) {
    const roles = JSON.parse(typingEl.getAttribute("data-typing"));
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        charIndex++;
        typingEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        charIndex--;
        typingEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(tick, isDeleting ? 45 : 85);
    };

    if (prefersReducedMotion) {
      typingEl.textContent = roles[0];
    } else {
      tick();
    }
  }

  /* ------------------------------------------------------------------------
     Contadores animados
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll("[data-counter]");

  if (counters.length) {
    const animateCounter = (el) => {
      const target = Number(el.getAttribute("data-counter"));
      const duration = 1600;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      };

      if (prefersReducedMotion) {
        el.textContent = target;
      } else {
        requestAnimationFrame(step);
      }
    };

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* ------------------------------------------------------------------------
     Parallax leve no hero (segue o mouse)
     ------------------------------------------------------------------------ */
  const heroVisual = document.querySelector(".hero-visual-frame");

  if (heroVisual && !prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelector(".hero")?.addEventListener("mousemove", (event) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth - 0.5) * 14;
      const y = (event.clientY / innerHeight - 0.5) * 14;
      heroVisual.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });
  }

  /* ------------------------------------------------------------------------
     Fundo animado com partículas — Canvas API
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("particle-canvas");

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    let width, height;
    let mouse = { x: null, y: null };

    const PARTICLE_COUNT_BASE = 90;
    const CONNECT_DISTANCE = 130;
    const MOUSE_RADIUS = 140;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const countForViewport = () =>
      Math.round(PARTICLE_COUNT_BASE * Math.min(1, (width * height) / (1440 * 800)));

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.6 + 0.6;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.x !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS) {
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
            this.x += (dx / dist) * force * 1.2;
            this.y += (dy / dist) * force * 1.2;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96, 165, 250, 0.55)";
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = Array.from({ length: countForViewport() }, () => new Particle());
    };

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECT_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.16 * (1 - dist / CONNECT_DISTANCE)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      drawConnections();
      requestAnimationFrame(loop);
    };

    resize();
    initParticles();
    loop();

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    window.addEventListener("mousemove", (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    });

    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });
  }
})();
