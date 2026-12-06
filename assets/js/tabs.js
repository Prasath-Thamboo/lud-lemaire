/**
 * Onglets accessibles (pattern WAI-ARIA) pour les blocs [data-tabs].
 * Navigation clavier : flèches gauche/droite, Début, Fin.
 */
(() => {
  document.querySelectorAll("[data-tabs]").forEach((tabsRoot) => {
    const tabs = [...tabsRoot.querySelectorAll('[role="tab"]')];

    const select = (tab, { focus = false } = {}) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const last = tabs.length - 1;
        const target = {
          ArrowRight: tabs[index === last ? 0 : index + 1],
          ArrowLeft: tabs[index === 0 ? last : index - 1],
          Home: tabs[0],
          End: tabs[last],
        }[event.key];
        if (!target) return;
        event.preventDefault();
        select(target, { focus: true });
      });
    });
  });
})();
