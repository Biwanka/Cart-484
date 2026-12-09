const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const modeButtons = [...document.querySelectorAll(".mode-button")];
const previewAnnouncement = document.querySelector("#mode-announcement");
const textSizeToggle = document.querySelector(".text-size-toggle");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav?.classList.toggle("is-open", !isExpanded);
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 720px)").matches) {
    siteNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
});

function selectMode(mode, moveFocus = false) {
  const activeButton = modeButtons.find((button) => button.dataset.mode === mode);
  if (!activeButton) return;

  modeButtons.forEach((button) => {
    const selected = button === activeButton;
    button.setAttribute("aria-pressed", String(selected));
    if (selected && moveFocus) button.focus();
  });

  document.querySelectorAll(".filter-preview").forEach((panel) => {
    panel.hidden = panel.id !== `${mode}-preview`;
  });

  if (previewAnnouncement) {
    previewAnnouncement.textContent = `${mode === "simple" ? "Simple" : "Advanced"} filter preview shown. This is an example, not a live search.`;
  }
}

modeButtons.forEach((button, index) => {
  button.addEventListener("click", () => selectMode(button.dataset.mode));
  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + modeButtons.length) % modeButtons.length;
    selectMode(modeButtons[nextIndex].dataset.mode, true);
  });
});

textSizeToggle?.addEventListener("click", () => {
  const isLarger = document.body.classList.toggle("larger-text");
  textSizeToggle.setAttribute("aria-pressed", String(isLarger));
  textSizeToggle.setAttribute("aria-label", isLarger ? "Use standard text size" : "Use larger text");
  const label = textSizeToggle.querySelector(".text-size-label");
  if (label) label.textContent = isLarger ? "Standard text" : "Larger text";
});
