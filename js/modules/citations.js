/**
 * Citation previews and clicks
 *
 * Hovering over a citation shows the reference it points to in a card under the link, much like
 * Wikipedia's reference previews: after a short pause, with the whole reference as the
 * bibliography shows it (its links included), and the card stays open while the pointer moves
 * into it. Clicking a citation scrolls to the reference and highlights it for a moment.
 */

const SHOW_DELAY = 250; // ms of hovering before the card opens
const HIDE_DELAY = 300; // ms after leaving the link or the card before it closes
const GAP = 10; // px between the link and the card, bridged by the card's pointer
const MARGIN = 8; // px the card keeps from the edges of the window

const TYPE_LABELS = {
  article: "Journal article",
  book: "Book",
  chapter: "Book chapter",
  report: "Report",
  thesis: "Thesis",
  preprint: "Preprint",
};

export class CitationManager {
  constructor() {
    this.card = null;
    this.active = null; // the citation whose reference the card shows
    this.showTimer = 0;
    this.hideTimer = 0;
    this.highlightTimer = 0;
    this.listeners = [];

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.setup());
    } else {
      this.setup();
    }

    window.addEventListener("pagehide", (event) => {
      if (!event.persisted) this.cleanup();
    });
  }

  listen(target, type, handler) {
    target.addEventListener(type, handler);
    this.listeners.push([target, type, handler]);
  }

  setup() {
    const citations = document.querySelectorAll(".citation[href^='#']");
    if (citations.length === 0) return;

    this.card = this.createCard();

    citations.forEach((citation) => {
      // Mice only: a tap on a touch screen goes straight to the reference
      this.listen(citation, "pointerenter", (event) => {
        if (event.pointerType === "mouse") this.scheduleShow(citation, event.clientX);
      });
      this.listen(citation, "pointerleave", (event) => {
        if (event.pointerType === "mouse") this.scheduleHide();
      });
      this.listen(citation, "focus", () => {
        if (citation.matches(":focus-visible")) this.show(citation);
      });
      this.listen(citation, "blur", () => this.scheduleHide());
      this.listen(citation, "click", (event) => this.goToReference(event, citation));
    });

    this.listen(this.card, "pointerenter", () => clearTimeout(this.hideTimer));
    this.listen(this.card, "pointerleave", () => this.scheduleHide());
    this.listen(document, "keydown", (event) => {
      if (event.key === "Escape") this.hide();
    });
    this.listen(window, "resize", () => this.hide());
  }

  createCard() {
    const card = document.createElement("div");
    card.className = "citation-preview";
    card.id = "citation-preview";
    card.setAttribute("role", "tooltip");

    const label = document.createElement("div");
    label.className = "citation-preview-label";
    const body = document.createElement("div");
    body.className = "citation-preview-body reference";
    card.append(label, body);

    document.body.appendChild(card);
    return card;
  }

  scheduleShow(citation, x) {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    // Moving from one citation to another while the card is open moves it at once
    const delay = this.active ? 0 : SHOW_DELAY;
    this.showTimer = setTimeout(() => this.show(citation, x), delay);
  }

  scheduleHide() {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => this.hide(), HIDE_DELAY);
  }

  show(citation, x) {
    clearTimeout(this.hideTimer);
    if (this.active !== citation) {
      this.fill(citation);
      this.active?.removeAttribute("aria-describedby");
      this.active = citation;
      citation.setAttribute("aria-describedby", this.card.id);
    }
    this.place(citation, x);
    this.card.classList.add("is-visible");
  }

  hide() {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    this.card?.classList.remove("is-visible");
    this.active?.removeAttribute("aria-describedby");
    this.active = null;
  }

  /** The reference as the page shows it, in the bibliography or as a card in the text */
  fill(citation) {
    const data = JSON.parse(citation.dataset.tooltip || "{}");
    const entry = document.getElementById(citation.hash.slice(1));
    const [label, body] = this.card.children;

    label.textContent = TYPE_LABELS[data.type] || "Reference";
    if (entry) {
      body.innerHTML = entry.innerHTML;
      return;
    }

    // No bibliography on the page: the little the citation itself knows
    body.replaceChildren();
    const authors = document.createElement("span");
    authors.className = "ref-author-list";
    authors.textContent = `${data.authors} (${data.year}).`;
    const title = document.createElement("i");
    title.textContent = data.title;
    body.append(authors, " ", title, data.journal ? `. ${data.journal}.` : ".");
  }

  /** Under the line of the link that the pointer is on, or over it if there's no room below */
  place(citation, x) {
    const card = this.card;
    const rects = [...citation.getClientRects()]; // two when the citation wraps onto a new line
    const rect =
      (x !== undefined && rects.find((r) => x >= r.left - 1 && x <= r.right + 1)) || rects[0];
    const anchor = x ?? rect.left + Math.min(rect.width / 2, 24);

    // The card is hidden but laid out, so it can be measured before it shows
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    const windowWidth = document.documentElement.clientWidth;
    const left = Math.max(MARGIN, Math.min(anchor - 24, windowWidth - width - MARGIN));

    const roomBelow = window.innerHeight - rect.bottom;
    const below = roomBelow >= height + GAP + MARGIN || roomBelow >= rect.top;
    const top = below ? rect.bottom + GAP : rect.top - GAP - height;

    card.classList.toggle("is-above", !below);
    card.style.left = `${left + window.scrollX}px`;
    card.style.top = `${top + window.scrollY}px`;
    card.style.setProperty("--pointer-x", `${Math.max(16, Math.min(anchor - left, width - 16))}px`);
  }

  goToReference(event, citation) {
    const entry = document.getElementById(citation.hash.slice(1));
    if (!entry) return;

    event.preventDefault();
    this.hide();
    entry.scrollIntoView({ behavior: "smooth", block: "center" });

    // Highlight the reference, then let the highlight fade
    clearTimeout(this.highlightTimer);
    entry.classList.add("is-highlighted");
    this.highlightTimer = setTimeout(() => entry.classList.remove("is-highlighted"), 1200);
  }

  cleanup() {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
    clearTimeout(this.highlightTimer);
    this.listeners.forEach(([target, type, handler]) => target.removeEventListener(type, handler));
    this.listeners = [];
    this.card?.remove();
    this.card = null;
    this.active = null;
  }
}
