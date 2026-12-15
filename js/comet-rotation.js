// Rotate the comets so their tails point away from the sun
(function () {
  const sun = document.getElementById("sun");
  const comets = document.querySelectorAll(".comet");

  if (!sun || comets.length === 0) return;

  // The flight takes up this much of each comet's animation (css/components/comet.css)
  const FLIGHT_FRACTION = 0.13;
  const SAMPLES = 60;

  // A comet's angle to the sun keeps changing as it flies, but it flies in a straight
  // line past a sun that stays put, so the whole flight can be worked out up front.
  // Handing the angles to the comet's own animation lets it run on the compositor,
  // with nothing to measure or update while it's in the air.
  function aim(comet) {
    const animation = comet.getAnimations().find((a) => a.animationName === "comet-aim");
    if (!animation) return;

    const style = getComputedStyle(comet);
    const flightX = parseFloat(style.getPropertyValue("--flight-x"));
    const flightY = parseFloat(style.getPropertyValue("--flight-y"));
    if (Number.isNaN(flightX) || Number.isNaN(flightY)) return;

    // From the sun to the comet's starting point (the two share the same origin)
    const startX = comet.offsetLeft + comet.offsetWidth / 2 - sun.offsetLeft - sun.offsetWidth / 2;
    const startY = comet.offsetTop + comet.offsetHeight / 2 - sun.offsetTop - sun.offsetHeight / 2;

    const keyframes = [];
    let angle = 0;
    for (let i = 0; i <= SAMPLES; i++) {
      const t = i / SAMPLES;
      const target = Math.atan2(startY + t * flightY, startX + t * flightX) * (180 / Math.PI);
      // Turn the short way round, so passing +/-180 degrees doesn't spin the comet
      angle += ((target - angle + 540) % 360) - 180;
      keyframes.push({ offset: t * FLIGHT_FRACTION, rotate: `${angle}deg` });
    }
    keyframes.push({ offset: 1, rotate: `${angle}deg` });
    animation.effect.setKeyframes(keyframes);
  }

  function aimAll() {
    comets.forEach(aim);
  }

  aimAll();
  // Comets far off-screen while loading may not have had an animation to aim yet
  comets.forEach((comet) => comet.addEventListener("animationstart", () => aim(comet)));

  // The flight paths depend on the window size, and the sun moves with the theme
  window.addEventListener("resize", aimAll);
  sun.addEventListener("transitionend", aimAll);
})();
