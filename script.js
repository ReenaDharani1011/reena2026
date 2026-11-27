const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(expanded));
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}


/* Scroll reveal animations. Existing menu behaviour above is unchanged. */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const revealGroups = [
    [".hero-copy", "left"],
    [".hero-flower", "right"],
    [".about-copy", "left"],
    [".about-photo-wrap", "right"],
    [".section-heading", "up"],
    [".skills-title", "left"],
    [".skills-content", "right"],
    [".contact-heading", "left"],
    [".contact-details", "right"],
    [".projects-hero h1", "up"],
    [".projects-note", "right"],
    [".projects-intro-text", "up"],
    [".project-copy", "left"],
    [".chai-gallery, .worli-gallery, .single-project-image, .craig-gallery", "right"]
  ];

  revealGroups.forEach(([selector, direction]) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.setAttribute("data-reveal", direction === "up" ? "up" : direction);
    });
  });

  // Stagger the five homepage project cards, so they appear one after another.
  document.querySelectorAll(".project-card").forEach((card, index) => {
    card.setAttribute("data-reveal", "up");
    card.setAttribute("data-reveal-delay", String(Math.min(index, 4)));
  });

  // Reveal skill/service icons and software icons with a gentle stagger.
  document.querySelectorAll(".services > div, .tool-icons img").forEach((item, index) => {
    item.setAttribute("data-reveal", "up");
    item.setAttribute("data-reveal-delay", String(index % 5));
  });

  // Each project row on the Projects page reveals as it enters the viewport.
  document.querySelectorAll(".project-section").forEach((section, index) => {
    section.querySelectorAll(".project-copy, .chai-gallery, .worli-gallery, .single-project-image, .craig-gallery")
      .forEach((element) => {
        if (!element.hasAttribute("data-reveal")) {
          element.setAttribute("data-reveal", element.classList.contains("project-copy") ? "left" : "right");
        }
      });
  });

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  revealItems.forEach((item) => observer.observe(item));
})();
