console.log("Home frontend javascript file");

$(function () {
  // Harakatni kamaytirish so'ralgan bo'lsa, halqa animatsiyasini to'xtatamiz
  const svg = document.querySelector(".loop_svg");
  if (svg && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    svg.pauseAnimations();
  }
});
