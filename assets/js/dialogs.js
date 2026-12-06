/**
 * Fenêtres modales natives (<dialog>) :
 *  - lecture d'un article de conseil en plein écran ;
 *  - visionneuse des photos de chantier (galerie [data-gallery]).
 */
(() => {
  // Fermeture commune : bouton [data-dialog-close] ou clic sur le fond
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.querySelector("[data-dialog-close]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  // --- Articles ---
  const articleDialog = document.querySelector("[data-article-dialog]");
  if (articleDialog) {
    const ui = {
      image: articleDialog.querySelector("[data-article-dialog-image]"),
      tag: articleDialog.querySelector("[data-article-dialog-tag]"),
      title: articleDialog.querySelector("[data-article-dialog-title]"),
      content: articleDialog.querySelector("[data-article-dialog-content]"),
    };

    document.querySelectorAll("[data-article]").forEach((card) => {
      card.querySelector("[data-article-open]")?.addEventListener("click", () => {
        const img = card.querySelector("img");
        ui.image.src = img.currentSrc || img.src;
        ui.image.alt = img.alt;
        ui.tag.textContent = card.querySelector(".article-card__tag")?.textContent ?? "";
        ui.title.textContent = card.querySelector("h3").textContent;
        ui.content.replaceChildren(...[...card.querySelector(".article-card__text").children].map((p) => p.cloneNode(true)));
        articleDialog.showModal();
      });
    });
  }

  // --- Visionneuse photo ---
  const lightbox = document.querySelector("[data-lightbox]");
  const gallery = document.querySelector("[data-gallery]");
  if (lightbox && gallery) {
    const items = [...gallery.querySelectorAll(".gallery__item")];
    const image = lightbox.querySelector("[data-lightbox-image]");
    const caption = lightbox.querySelector("[data-lightbox-caption]");
    let current = 0;

    const show = (index) => {
      current = (index + items.length) % items.length;
      const item = items[current];
      const thumb = item.querySelector("img");
      image.src = item.dataset.full || thumb.src;
      image.alt = thumb.alt;
      caption.textContent = `${thumb.alt} — ${current + 1} / ${items.length}`;
    };

    items.forEach((item, index) =>
      item.addEventListener("click", () => {
        show(index);
        lightbox.showModal();
      })
    );
    lightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => show(current - 1));
    lightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => show(current + 1));
    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }
})();
