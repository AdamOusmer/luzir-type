import { path, nodes } from "../lib/characters.js";
const el = (id) => document.getElementById(id);
el("outline").innerHTML =
  `<g transform="scale(1,-1)"><path d="${path}"/>${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>`;
el("nodes").onclick = (e) => {
  const hide = el("outline").classList.toggle("solid");
  e.target.textContent = hide ? "Show points" : "Hide points";
  e.target.setAttribute("aria-pressed", String(!hide));
};
const zone = { timeZone: "Europe/Lisbon" };
const clock = new Intl.DateTimeFormat("en-GB", {
  ...zone,
  timeStyle: "medium",
});
const date = new Intl.DateTimeFormat("pt-PT", { ...zone, dateStyle: "long" });
function tick() {
  const now = new Date();
  document.querySelector("time").textContent = clock.format(now);
  el("date").textContent = date.format(now);
}
tick();
setInterval(tick, 1000);
