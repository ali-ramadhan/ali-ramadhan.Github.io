/**
 * Scenery Module
 * Pauses the decorative CSS animations inside .scenery elements while they're
 * scrolled out of view (see css/components/scenery.css), so only the layer you're
 * looking at keeps the compositor busy.
 */

class SceneryManager {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    if (!("IntersectionObserver" in window)) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      // Resume a little before the scenery scrolls into view
      { rootMargin: "200px 0px" }
    );

    document.querySelectorAll(".scenery").forEach((element) => this.observer.observe(element));
  }

  cleanup() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

export { SceneryManager };
