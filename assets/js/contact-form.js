/**
 * Formulaire de contact : validation et envoi sans rechargement (Formspree).
 * Sans JavaScript, le formulaire reste fonctionnel (envoi classique).
 */
(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");
  const submit = form.querySelector('[type="submit"]');

  const MESSAGES = {
    invalid: "Merci de renseigner votre nom, un e-mail valide et votre message.",
    sending: "Envoi en cours…",
    success: "Merci ! Votre message a bien été envoyé. Nous vous répondrons rapidement.",
    error: "Oups, l'envoi a échoué. Réessayez ou écrivez-nous directement à contact@ludovic.com.",
  };

  const setStatus = (text, type = "") => {
    status.textContent = text;
    status.className = `form-status${type ? ` form-status--${type}` : ""}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      setStatus(MESSAGES.invalid, "error");
      form.querySelector(":invalid")?.focus();
      return;
    }

    submit.disabled = true;
    setStatus(MESSAGES.sending);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus(MESSAGES.success, "success");
    } catch {
      setStatus(MESSAGES.error, "error");
    } finally {
      submit.disabled = false;
    }
  });
})();
