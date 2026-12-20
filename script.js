"use strict";

/*
  Small progressive enhancements only.
  The portfolio content and links still work if JavaScript is disabled.
*/

// This class enables the reveal animation in CSS.
document.documentElement.classList.add("js");

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/** Open or close the mobile navigation and keep ARIA state in sync. */
function setNavigation(open) {
  if (!navToggle || !navLinks) return;

  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    setNavigation(!navLinks.classList.contains("open"));
  });

  // After choosing a section on mobile, close the menu again.
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavigation(false);
  });

  // Escape is the expected keyboard way out of an open menu.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavigation(false);
  });
}

/*
  IntersectionObserver is more efficient than listening to every scroll event:
  the browser tells us when a section or card becomes visible.
*/
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // Animate each item once.
      }
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  // Older browser fallback: never leave content hidden.
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Highlight the navigation link for the section currently on screen.
const sectionLinks = new Map(
  [...document.querySelectorAll('.nav-links a[href^="#"]')].map((link) => [
    link.getAttribute("href").slice(1),
    link,
  ])
);

if ("IntersectionObserver" in window && sectionLinks.size > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        sectionLinks.forEach((link) => link.classList.remove("active"));
        sectionLinks.get(entry.target.id)?.classList.add("active");
      }
    },
    // Treat the middle band of the viewport as the "current" section.
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sectionLinks.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}
