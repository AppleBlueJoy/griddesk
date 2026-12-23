const header = document.querySelector("header");
const menu = document.querySelector("#menu");
function toggleMenu(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
function updateHeader() {
  header.classList.toggle("scrolled", scrollY > 20);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
menu.addEventListener("click", () => toggleMenu(!header.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && header.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

const buttons = document.querySelectorAll("[data-shot]");
const shot = document.querySelector("#shot");
const caption = document.createElement("p");
caption.id = "caption";
caption.setAttribute("aria-live","polite");
document.querySelector(".showcase").after(caption);
function selectFeature(button) {
  buttons.forEach(item => item.setAttribute("aria-pressed", String(button === item)));
  shot.src = "assets/" + button.dataset.shot + ".png";
  shot.alt = "格屿的" + button.querySelector("span").firstChild.textContent + "界面";
  caption.textContent = button.querySelector("small").textContent;
}
buttons.forEach(button => button.addEventListener("click", () => selectFeature(button)));
selectFeature(buttons[0]);

const video = document.querySelector("#video");
const play = document.querySelector("#play");
play.hidden = false;
video.controls = false;
function startDemo() {
  play.hidden = true;
  video.controls = true;
  video.play().catch(() => { video.controls = true; });
}
play.addEventListener("click", startDemo);
document.querySelector("[data-play]").addEventListener("click", startDemo);
video.addEventListener("ended", () => {
  video.controls = false;
  play.hidden = false;
});
