/**
 * Effet « machine à écrire » sur les éléments [data-typing].
 * Les mots sont fournis en JSON : data-typing='["mot 1", "mot 2"]'.
 * Remplace la librairie Typed.js (aucune dépendance externe).
 */
(() => {
  const TYPE_SPEED = 70;
  const DELETE_SPEED = 40;
  const PAUSE_AFTER_WORD = 1800;
  const PAUSE_BEFORE_NEXT = 300;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const animate = async (el, words) => {
    let index = 0;
    for (;;) {
      const word = words[index];
      for (let i = 1; i <= word.length; i++) {
        el.textContent = word.slice(0, i);
        await wait(TYPE_SPEED);
      }
      await wait(PAUSE_AFTER_WORD);
      for (let i = word.length; i >= 0; i--) {
        el.textContent = word.slice(0, i);
        await wait(DELETE_SPEED);
      }
      await wait(PAUSE_BEFORE_NEXT);
      index = (index + 1) % words.length;
    }
  };

  document.querySelectorAll("[data-typing]").forEach((el) => {
    let words;
    try {
      words = JSON.parse(el.dataset.typing);
    } catch {
      return;
    }
    if (!Array.isArray(words) || words.length === 0 || reducedMotion) return;
    // Le texte initial reste lisible par les lecteurs d'écran
    el.setAttribute("aria-label", words.join(", "));
    animate(el, words);
  });
})();
