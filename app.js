"use strict";
const $ = (s) => document.querySelector(s);
const root = $("#workspace");
const key = "aj.v1.pixel-trail-academy";
const escapeHTML = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
let toast;
function notify(text) {
  $("#notice").textContent = text;
  clearTimeout(toast);
  toast = setTimeout(() => ($("#notice").textContent = ""), 3200);
}
function load(defaults) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaults;
  } catch {
    return defaults;
  }
}
function save(value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    notify("Browser storage is full or disabled. Changes are temporary.");
  }
}
const usd = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const tabs = (items, active) =>
  items
    .map(
      (v, i) =>
        `<button type="button" data-tab="${i}" aria-pressed="${active === i}">${escapeHTML(v)}</button>`,
    )
    .join("");
function artwork(content, background = "var(--tint)") {
  return `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="360" height="240" fill="${background}"/>${content}</svg>`;
}

const lessons = [
  [
    "Which element marks the main heading?",
    ["<p>", "<h1>", "<em>"],
    1,
    "A level-one heading identifies the main topic.",
  ],
  [
    'Which selector matches class="card"?',
    [".card", "#card", "card"],
    0,
    "A dot selects a class. A hash selects an ID.",
  ],
  [
    "Which property adds space inside the border?",
    ["margin", "gap", "padding"],
    2,
    "Padding sits between content and its border.",
  ],
  [
    "Which declaration makes a flex container?",
    ["flex: 1", "display: flex", "align: flex"],
    1,
    "The display property sets how children are arranged.",
  ],
];
let step = load(0);
function draw() {
  if (step === lessons.length) {
    root.innerHTML =
      '<article class="tint"><h2>Four out of four.</h2><p>You finished the trail.</p><button id="again">Start over</button></article>';
    return;
  }
  const [q, opts] = lessons[step];
  root.innerHTML = `<article class="tint"><small>Lesson ${step + 1} / 4</small><progress max="4" value="${step}" aria-label="Complete"></progress><h2>${q}</h2>${opts.map((o, i) => `<button data-i="${i}">${escapeHTML(o)}</button>`).join("")}<p id="feedback" role="status"></p><button class="primary" id="next" disabled>Continue →</button></article>`;
}
root.onclick = (e) => {
  const b = e.target;
  if (b.id === "again" || b.id === "next") {
    step = b.id === "again" ? 0 : step + 1;
    save(step);
    draw();
    return;
  }
  if (b.dataset.i === undefined) return;
  const ok = +b.dataset.i === lessons[step][2];
  $("#feedback").textContent = ok
    ? "Correct. " + lessons[step][3]
    : "Try another answer.";
  b.disabled = true;
  if (ok) {
    $("#next").disabled = false;
    root.querySelectorAll("[data-i]").forEach((x) => (x.disabled = true));
  }
};
draw();
