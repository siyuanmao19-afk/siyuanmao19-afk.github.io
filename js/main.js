(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function syncThemeLabel() {
    if (!themeLabel) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeLabel.textContent = isDark ? "Day Mode" : "Cyber Mode";
  }

  // 1. Light / Cyber Dark mode with localStorage persistence
  const saved = localStorage.getItem("siyuan-y2k-theme");
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }
  syncThemeLabel();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("siyuan-y2k-theme", next);
      syncThemeLabel();
    });
  }

  // 2. Interactive Research & Project track filter
  const filterBtns = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const show = target === "all" || card.getAttribute("data-category") === target;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 3. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 4. Smooth scroll reveal
  const sections = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (items) => {
        items.forEach((item) => {
          if (item.isIntersecting) {
            item.target.classList.add("visible");
            io.unobserve(item.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach((s) => io.observe(s));
  } else {
    sections.forEach((s) => s.classList.add("visible"));
  }
})();
