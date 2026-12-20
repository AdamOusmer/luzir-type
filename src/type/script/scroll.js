import Lenis from "lenis";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let scrollController;
function configureScroll() {
  scrollController?.destroy();
  scrollController = motion.matches
    ? null
    : new Lenis({
        autoRaf: true,
        anchors: true,
        allowNestedScroll: true,
        lerp: 0.12,
      });
}
configureScroll();
motion.addEventListener("change", configureScroll);

export function keepInView(element) {
  const top = element.getBoundingClientRect().top;
  if (top > 0 && top < innerHeight * 0.4) return;
  if (scrollController) {
    scrollController.resize();
    scrollController.scrollTo(element, { immediate: true });
  } else {
    element.scrollIntoView({ block: "start", behavior: "instant" });
  }
}
