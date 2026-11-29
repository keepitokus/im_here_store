// Keep the create action focused when a layout change hides its active link.
export const HOME_HERO_FOCUS_SCRIPT = `document.addEventListener("focusout", (event) => {
  const link = event.target;
  if (!link.matches?.("[data-home-hero-create]") || event.relatedTarget || link.getClientRects().length) return;

  window.requestAnimationFrame(() => {
    if (document.activeElement !== document.body || link.getClientRects().length) return;

    const links = link.closest("section")?.querySelectorAll("[data-home-hero-create]");
    Array.from(links ?? []).find((candidate) => candidate.getClientRects().length)?.focus();
  });
});`;
