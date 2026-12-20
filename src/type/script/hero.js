const motion = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let visible = false;
let frame;
let elapsed = 0;
let previous;
const turn = 2 * Math.PI;
function flow(time) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const count = Math.min(76, Math.max(44, Math.round(width / 19)));
  const segments = Math.ceil(width / 8);
  const drift = time * 0.34;
  const light = ctx.createLinearGradient(0, 0, width, 0);
  for (let i = 0; i <= 48; i++) {
    const phase = (i / 48) * 1.12 - time / 11 - 0.38;
    const gleam = (0.5 + 0.5 * Math.cos(turn * phase)) ** 4;
    light.addColorStop(i / 48, `rgba(${document.documentElement.classList.contains("display") ? "255,150,156" : "108,230,226"},${0.52 + 0.48 * gleam})`);
  }
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = light;
  ctx.lineWidth = width < 700 ? 0.9 : 1.12;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const delay = u * 3.8;
    const lift = 0.24 + 0.62 * u + 0.09 * Math.sin(drift - delay);
    const slope = 0.15 - 0.073 * u + 0.02 * Math.cos(drift * 0.72 + delay);
    ctx.globalAlpha = 0.14 + 0.66 * u ** 1.45;
    ctx.beginPath();
    for (let j = 0; j <= segments; j++) {
      const x = j / segments;
      const phase = turn * x - drift - delay;
      const rise = (1 + Math.tanh((x - lift) / slope)) / 2;
      const ripple =
        0.042 * Math.sin(phase) + 0.019 * Math.sin(phase * 1.9 + drift * 0.6);
      const fold = 0.055 * Math.sin(4.8 * u + drift * 0.8 - x * 3);
      const y = 0.765 + 0.17 * u - (0.29 + 0.14 * u) * rise + ripple + fold;
      ctx.lineTo(x * width, (0.2 + y * 0.68) * height);
    }
    ctx.stroke();
  }
}
function animate(now) {
  if (previous !== undefined) elapsed += (now - previous) / 1000;
  previous = now;
  flow(elapsed);
  frame = requestAnimationFrame(animate);
}
function refresh() {
  cancelAnimationFrame(frame);
  previous = undefined;
  if (!visible || document.hidden) return;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * scale;
  canvas.height = canvas.clientHeight * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.globalCompositeOperation = "lighter";
  if (motion.matches) flow(0);
  else frame = requestAnimationFrame(animate);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  refresh();
}).observe(canvas);
new ResizeObserver(refresh).observe(canvas);
motion.addEventListener("change", refresh);
document.addEventListener("visibilitychange", refresh);

const cover = document.getElementById("cover");
function setTracking() {
  const title = document.querySelector("h1");
  title.style.letterSpacing = cover.value / 1000 + "em";
  title.style.transform = "scale(" + Math.min(1, innerWidth * .91 / title.scrollWidth) + ")";
  cover.nextElementSibling.value = cover.value;
  cover.style.setProperty(
    "--fill",
    ((cover.value - cover.min) / (cover.max - cover.min)) * 100 + "%",
  );
}
cover.oninput = setTracking;
setTracking();
document.fonts.ready.then(setTracking);
addEventListener("resize", setTracking);
