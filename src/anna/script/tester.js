const el = (id) => document.getElementById(id);
const sample = el("sample");
const phone = matchMedia("(max-width:720px)");
function update() {
  for (const input of document.querySelectorAll("#tester input[type=range]")) {
    input.nextElementSibling.value = input.value;
    input.style.setProperty(
      "--fill",
      ((input.value - input.min) / (input.max - input.min)) * 100 + "%",
    );
  }
  sample.style.fontFamily = el("style").value;
  sample.style.fontWeight = el("weight").value;
  sample.style.fontSize = el("size").value + "px";
  sample.style.letterSpacing = el("track").value / 1000 + "em";
  sample.style.fontVariantNumeric =
    el("fixed").ariaPressed === "true" ? "tabular-nums" : "normal";
  if (!CSS.supports("field-sizing", "content")) {
    sample.style.height = "auto";
    sample.style.height = sample.scrollHeight + 3 + "px";
  }
}
const examples = [
  sample.value,
  "A luz da manhã.\nSão João, verão.",
  "0123456789\n16:48:07",
  "€ 1.298,50\n$ 3,604.75",
];
const choices = document.querySelectorAll(
  "#tester .choices button:not(#fixed)",
);
function preset(index) {
  choices.forEach((button, i) => (button.ariaPressed = String(i === index)));
  if (index >= 0) sample.value = examples[index];
  update();
}
choices.forEach((button, i) => (button.onclick = () => preset(i)));
sample.oninput = () => preset(-1);
el("fixed").onclick = (e) => {
  e.target.ariaPressed = String(e.target.ariaPressed !== "true");
  update();
};
el("reset").onclick = () => {
  el("size").value = phone.matches ? Math.round(innerWidth * 0.095) : 84;
  el("weight").value = 500;
  el("track").value = -30;
  el("style").selectedIndex = 0;
  el("fixed").ariaPressed = "false";
  preset(0);
};
el("reset").click();
document
  .querySelectorAll("#tester input,#tester select")
  .forEach((control) => (control.oninput = update));
el("style").onchange = () => {
  if (!/\d/.test(sample.value) && examples.includes(sample.value)) preset(2);
  else update();
};
