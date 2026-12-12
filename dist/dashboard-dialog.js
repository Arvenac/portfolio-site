(() => {
  const links = document.querySelectorAll(".dashboard-link[data-preview-title]");
  const dialog = document.getElementById("dashboard-dialog");
  if (!links.length || !dialog || typeof dialog.showModal !== "function") return;

  const display = dialog.querySelector("img");
  let activeLink;
  links.forEach((link) => link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const thumbnail = link.querySelector("img");
    if (!thumbnail) return;
    event.preventDefault();
    activeLink = link;
    dialog.setAttribute("aria-label", link.dataset.previewTitle);
    display.src = link.href;
    display.alt = thumbnail.alt;
    display.width = thumbnail.naturalWidth || thumbnail.width;
    display.height = thumbnail.naturalHeight || thumbnail.height;
    dialog.showModal();
  }));

  dialog.querySelector(".dashboard-image-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => activeLink?.focus({preventScroll: true}));
})();
