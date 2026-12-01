(() => {
  const nav = document.getElementById("siteNav");
  const navLinks = document.getElementById("navLinks");
  const navToggle = document.getElementById("navToggle");
  const navButtons = Array.from(document.querySelectorAll(".nav-links button"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    navLinks.classList.remove("open");
  }

  document.querySelectorAll("[data-target]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection(el.dataset.target);
    });
  });

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.target === id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // 產品迴圈的手機截圖：滑到畫面中央時放大，離開中央時縮小
  const loopPhones = Array.from(document.querySelectorAll(".loop-phone"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (loopPhones.length && !prefersReducedMotion) {
    let ticking = false;
    const updateLoopScale = () => {
      const vh = window.innerHeight;
      loopPhones.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - vh / 2);
        const progress = Math.max(0, 1 - distance / (vh / 1.4));
        const scale = 0.82 + progress * 0.24;
        el.style.transform = `scale(${scale.toFixed(3)})`;
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateLoopScale);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateLoopScale();
  }
})();
