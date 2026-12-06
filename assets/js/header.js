/**
 * En-tête : fond au défilement, menu mobile, lien actif (scrollspy),
 * bouton « retour en haut » et année du copyright.
 */
(() => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const backToTop = document.querySelector("[data-back-to-top]");
  if (!header) return;

  const SCROLLED_OFFSET = 20;
  const BACK_TO_TOP_OFFSET = 600;

  // --- Fond de l'en-tête + bouton retour en haut ---
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > SCROLLED_OFFSET);
    backToTop?.classList.toggle("is-visible", y > BACK_TO_TOP_OFFSET);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0 }));

  // --- Menu mobile ---
  const setMenuOpen = (open) => {
    header.classList.toggle("is-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.querySelector(".visually-hidden")?.replaceChildren(open ? "Fermer le menu" : "Ouvrir le menu");
  };

  toggle?.addEventListener("click", () => setMenuOpen(!header.classList.contains("is-open")));
  header.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  // --- Lien actif selon la section visible ---
  const links = [...header.querySelectorAll('.nav__link[href^="#"]')];
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle("is-active", link.hash === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // --- Année du copyright toujours à jour ---
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
