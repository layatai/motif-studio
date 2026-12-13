const find = (selector) => document.querySelector(selector);
const sample = find("#sample-movie");
const play = find("#play");
const sound = find("#sound");
const full = find("#full");
const timeline = find(".timeline");
const seek = timeline.querySelector("input");
const time = find("#time");
const dialog = find("dialog");
const tour = dialog.querySelector("video");

function updatePlayer() {
  play.classList.toggle("on", !sample.paused);
  play.setAttribute(
    "aria-label",
    sample.paused ? play.dataset.play : play.dataset.pause,
  );
  sound.classList.toggle("on", sample.muted);
  sound.setAttribute(
    "aria-label",
    sample.muted ? sound.dataset.muted : sound.dataset.sound,
  );
}
function updateTime() {
  const seconds = sample.currentTime;
  time.textContent = "0:" + String(Math.floor(seconds)).padStart(2, "0");
  seek.value = seconds;
  seek.setAttribute("aria-valuetext", time.textContent);
  timeline.style.setProperty("--seek", (100 * seconds) / seek.max + "%");
}
function nativePlayer() {
  sample.controls = true;
  find(".transport").hidden = timeline.hidden = true;
}
function toggleSample() {
  if (sample.controls) return;
  if (sample.paused) sample.play().catch(nativePlayer);
  else sample.pause();
}
sample.addEventListener("click", toggleSample);
play.addEventListener("click", toggleSample);
sound.addEventListener("click", () => {
  sample.muted = !sample.muted;
});
for (const event of ["play", "pause", "volumechange", "ended"])
  sample.addEventListener(event, updatePlayer);
sample.addEventListener("timeupdate", updateTime);
seek.addEventListener("input", () => {
  if (sample.readyState === 0) sample.preload = "auto";
  sample.currentTime = Number(seek.value);
  updateTime();
});
if (sample.requestFullscreen && document.fullscreenEnabled) {
  full.addEventListener("click", async () => {
    try {
      await sample.requestFullscreen();
    } catch {
      nativePlayer();
    }
  });
  document.addEventListener("fullscreenchange", () => {
    sample.controls = document.fullscreenElement === sample;
  });
} else if (sample.webkitEnterFullscreen) {
  full.addEventListener("click", () => sample.webkitEnterFullscreen());
} else full.hidden = true;
sample.controls = false;
find(".transport").hidden = timeline.hidden = false;
updatePlayer();
updateTime();

for (const link of document.querySelectorAll("[data-tour]")) {
  link.addEventListener("click", (event) => {
    if (!dialog.showModal) return;
    event.preventDefault();
    sample.pause();
    dialog.showModal();
    tour.play().catch(() => {});
  });
}
find(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => tour.pause());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const options = document.querySelectorAll(".options button");
const screen = find("#screen");
for (const button of options) {
  button.addEventListener("click", () => {
    for (const item of options) {
      item.setAttribute("aria-pressed", String(item === button));
      document.getElementById(item.getAttribute("aria-controls")).hidden =
        item !== button;
    }
    screen.src = button.dataset.img;
    screen.alt = button.dataset.alt;
    screen.parentElement.href = screen.src;
  });
}
function reveal(hash) {
  const section = document.getElementById(hash.slice(1));
  if (section instanceof HTMLDetailsElement) section.open = true;
}
for (const link of document.querySelectorAll(".note"))
  link.addEventListener("click", () => reveal(link.hash));
window.addEventListener("hashchange", () => reveal(location.hash));
reveal(location.hash);
