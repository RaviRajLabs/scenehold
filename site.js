// Set chromeStore to the verified listing URL at release. Null keeps pre-launch.
const release = { chromeStore: null, launchForm: null };

function followPolicyLink() {
  const page = location.hash.slice(1);
  if (["privacy", "terms", "refunds"].includes(page)) {
    location.replace("./" + page + ".html");
  }
}
followPolicyLink();
window.addEventListener("hashchange", followPolicyLink);

const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
const mobile = matchMedia("(max-width: 820px)");
function setMenu(open) {
  menu.hidden = !mobile.matches;
  menu.setAttribute("aria-expanded", String(open));
  nav.hidden = mobile.matches && !open;
}
setMenu(false);
mobile.addEventListener("change", () => setMenu(false));
menu.onclick = () => setMenu(nav.hidden);
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobile.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});

const dialog = document.querySelector("dialog");
const live = /^https:\/\/chromewebstore\.google\.com\/detail\/(?:[^/]+\/)?[a-p]{32}\/?$/.test(release.chromeStore);
for (const button of document.querySelectorAll("[data-release]")) {
  if (live) {
    button.href = release.chromeStore;
    button.querySelector("span").textContent = "Add to Chrome — Free";
    button.querySelector("svg").remove();
  } else if (release.launchForm) {
    button.href = release.launchForm;
  } else {
    button.setAttribute("aria-haspopup", "dialog");
    button.onclick = event => {
      event.preventDefault();
      dialog.showModal();
    };
  }
}
if (live) {
  document.querySelector("[data-install]").textContent =
    "Add SceneHold from the Chrome Web Store and pin it to your desktop browser toolbar.";
}
for (const status of document.querySelectorAll("[data-status]")) {
  if (live) status.textContent = "Available for desktop Chrome";
  else if (release.launchForm) status.textContent = "Coming to desktop Chrome";
}

// Keep one walkthrough visible, including when a selected summary is pressed again.
for (const summary of document.querySelectorAll(".walk summary")) {
  summary.onclick = event => {
    if (summary.parentElement.open) event.preventDefault();
  };
}
