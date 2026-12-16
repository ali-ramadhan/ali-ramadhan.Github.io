/**
 * Scenery Module
 * Keeps the decorative layer scenery from costing more than it has to (see
 * css/components/scenery.css):
 * - Reveals the artwork that's held back until the page has first painted.
 * - Pauses the CSS animations inside .scenery elements while they're scrolled out of
 *   view, so only the layer you're looking at keeps the compositor busy.
 */

class SceneryManager {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    this.revealAfterFirstPaint();
    this.pauseOffscreen();
  }

  revealAfterFirstPaint() {
    const reveal = () => document.documentElement.classList.add("scenery-ready");

    // Reports the first contentful paint, even if it has already happened
    if (window.PerformanceObserver?.supportedEntryTypes?.includes("paint")) {
      new PerformanceObserver((list, observer) => {
        if (list.getEntriesByName("first-contentful-paint").length === 0) return;
        observer.disconnect();
        reveal();
      }).observe({ type: "paint", buffered: true });
    }

    // In case that's unsupported or never reported
    setTimeout(reveal, 1000);
  }

  pauseOffscreen() {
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
