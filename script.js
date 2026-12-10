(() => {
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const yearEl = document.getElementById("current-year");
  const typedNameEl = document.getElementById("typed-name");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Typing effect for hero name
  if (typedNameEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const fullName = (typedNameEl.textContent || "").trim();
    if (fullName) {
      typedNameEl.textContent = "";
      let index = 0;

      const typeNextChar = () => {
        if (index < fullName.length) {
          typedNameEl.textContent += fullName.charAt(index);
          index += 1;
          const delay = fullName.charAt(index - 1) === " " ? 130 : 75;
          setTimeout(typeNextChar, delay);
        }
      };

      setTimeout(typeNextChar, 220);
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

  // Active nav highlight on scroll
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${id}`);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
