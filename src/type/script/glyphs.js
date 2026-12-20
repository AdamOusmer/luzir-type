import { keepInView } from "./scroll.js";
import { groups } from "../lib/characters.js";
const el = (id) => document.getElementById(id);
const labels = [
  "Uppercase",
  "Lowercase",
  "Extended",
  "Figures",
  "Punctuation",
  "Symbols",
  "Spacing",
];
const spacing = {
  "\r": ["Return", "A luz\ndo dia", "Forces a new line."],
  " ": ["Space", "A luz", "Words can wrap at the space."],
  "\u00a0": ["No-break space", "A\u00a0luz", "Keeps the words on one line."],
  "\u00ad": [
    "Soft hyphen",
    "lu\u00adzir",
    "Shows a hyphen only at a line break.",
  ],
};
for (const [char, name] of groups.Spacing) {
  spacing[char] ??= [name, "A" + char + "A", name + " between two capitals."];
}
function showLetter(char) {
  const letter = el("letter");
  const example = spacing[char];
  letter.classList.toggle("example", Boolean(example));
  if (!example) {
    letter.textContent = char;
    return;
  }
  const words = document.createElement("span");
  words.textContent = example[1];
  if (char === " " || char === "\u00ad") words.className = "narrow";
  const description = document.createElement("small");
  description.textContent = example[2];
  letter.replaceChildren(words, description);
}
function select(group) {
  for (const tab of el("tabs").children)
    tab.ariaPressed = String(tab.textContent === group);
  el("grid").classList.toggle("spacing", group === "Spacing");
  el("grid").replaceChildren();
  for (const [char, name] of groups[group]) {
    const button = document.createElement("button");
    const code =
      "U+" + char.codePointAt(0).toString(16).padStart(4, "0").toUpperCase();
    button.textContent = spacing[char]?.[0] ?? char;
    button.title = name;
    button.setAttribute("aria-label", name);
    button.onclick = () => {
      for (const item of el("grid").children)
        item.ariaPressed = String(button === item);
      showLetter(char);
      el("name").textContent = code + " · " + name;
    };
    el("grid").append(button);
  }
  el("grid").firstChild.click();
}
for (const group of labels) {
  const tab = document.createElement("button");
  tab.textContent = group;
  tab.onclick = () => {
    select(group);
    keepInView(el("tabs").parentElement);
  };
  el("tabs").append(tab);
}
select("Lowercase");
el("grid").children[17].click();
