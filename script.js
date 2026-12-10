(() => {
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const sideWheelTrack = document.querySelector(".side-wheel-track");
  const sideTabs = Array.from(document.querySelectorAll(".side-tab"));
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const copyButtons = document.querySelectorAll(".copy-btn");
  const yearEl = document.getElementById("current-year");
  const typedNameEl = document.getElementById("typed-name");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Infinite typing & deleting effect for hero name (3s pause)
  if (typedNameEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const fullName = (typedNameEl.textContent || "").trim();
    if (fullName) {
      typedNameEl.textContent = "";
      let index = 0;
      let isDeleting = false;

      const step = () => {
        if (isDeleting) {
          index -= 1;
          typedNameEl.textContent = fullName.slice(0, index);
          if (index > 0) {
            setTimeout(step, 45);
          } else {
            isDeleting = false;
            setTimeout(step, 350);
          }
        } else {
          index += 1;
          typedNameEl.textContent = fullName.slice(0, index);
          if (index < fullName.length) {
            const delay = fullName.charAt(index - 1) === " " ? 120 : 80;
            setTimeout(step, delay);
          } else {
            isDeleting = true;
            setTimeout(step, 3000);
          }
        }
      };

      setTimeout(step, 220);
    }
  }

  // Mobile navigation toggle
  mobileMenuToggle?.addEventListener("click", () => {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    mobileMenuToggle.setAttribute("aria-expanded", String(!isExpanded));
    if (mobileNav) {
      mobileNav.hidden = isExpanded;
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Project filtering
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-categories") || "").split(/\s+/);
        const matches = filter === "all" || categories.includes(filter);
        card.hidden = !matches;
      });
    });
  });

  // Copy email button
  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const original = button.textContent;
        button.textContent = "Copied";
        setTimeout(() => {
          button.textContent = original;
        }, 1800);
      } catch {
        button.textContent = "Failed";
      }
    });
  });

  // Active semicircular wheel & mobile-link focus on scroll
  const setActiveSection = (activeId) => {
    const activeIndex = Math.max(
      0,
      sideTabs.findIndex((tab) => tab.getAttribute("data-section") === activeId)
    );

    const radiusMid = 128;
    const stepDeg = 42;

    sideTabs.forEach((tab, index) => {
      const diff = index - activeIndex;
      const isMatch = diff === 0;
      tab.classList.toggle("active", isMatch);

      const angleDeg = Math.max(-82, Math.min(82, diff * stepDeg));
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = Math.round(radiusMid * Math.cos(angleRad));
      const y = Math.round(radiusMid * Math.sin(angleRad));
      const tiltDeg = Math.round(angleDeg * 0.45);

      tab.style.setProperty("--wheel-x", `${x}px`);
      tab.style.setProperty("--wheel-y", `${y}px`);
      tab.style.setProperty("--wheel-rot", `${tiltDeg}deg`);

      if (diff === 0) {
        tab.setAttribute("data-wheel", "active");
        tab.setAttribute("aria-current", "true");
      } else if (diff === -1) {
        tab.setAttribute("data-wheel", "prev");
        tab.removeAttribute("aria-current");
      } else if (diff === 1) {
        tab.setAttribute("data-wheel", "next");
        tab.removeAttribute("aria-current");
      } else {
        tab.setAttribute("data-wheel", "far");
        tab.removeAttribute("aria-current");
      }
    });

    mobileNavLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  if (sections.length > 0) {
    let ticking = false;

    const updateActiveOnScroll = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 80) {
        setActiveSection(sections[0].id);
        return;
      }

      if (window.innerHeight + scrollY >= docHeight - 24) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const focusLine = window.innerHeight * 0.35;
      let currentId = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= focusLine) {
          currentId = section.id;
        }
      }

      setActiveSection(currentId);
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveOnScroll);
      }
    };

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    updateActiveOnScroll();
  }
})();
