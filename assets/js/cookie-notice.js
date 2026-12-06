/**
 * Bandeau d'information cookies, non bloquant.
 * Le choix est mémorisé dans le navigateur (localStorage).
 */
(() => {
  const STORAGE_KEY = "cookiesAccepted";
  const notice = document.querySelector("[data-cookie-notice]");
  if (!notice) return;

  const read = () => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  };

  if (read()) return;
  notice.hidden = false;

  notice.querySelector("[data-cookie-accept]")?.addEventListener("click", () => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* navigation privée : on masque simplement le bandeau */
    }
    notice.hidden = true;
  });
})();
