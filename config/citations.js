/**
 * Custom Citation Plugin for markdown-it
 * Handles @citep[key] for parenthetical citations like "(Angell & Godwin, 1977)" and
 * @citet[key] for textual ones like "Angell & Godwin (1977)". Both take several keys
 * separated by semicolons, each with an optional locator after a comma, e.g.
 * @citep[dagum2016; koshy2001, p. 86]
 *
 * Two markers, each on a line of its own, show the references themselves:
 * [[reference:deacon1933]] shows one where it stands, e.g. above a few words about that
 * paper, and [[bibliography]] lists the rest of the references cited on the page
 */

import { readFileSync } from "fs";
import path from "path";
import yaml from "js-yaml";

// Store to track used citations per page
const pageCitations = new Map();

// Cache for loaded reference files
const referenceCache = new Map();

/**
 * Load references from a YAML file
 * @param {string} filename - The filename (without .yaml extension)
 * @returns {Object} - Parsed references object
 */
function loadReferences(filename) {
  if (referenceCache.has(filename)) {
    return referenceCache.get(filename);
  }

  try {
    const referencePath = path.join(process.cwd(), "_data", "references", `${filename}.yaml`);
    const referenceData = yaml.load(readFileSync(referencePath, "utf8"));
    referenceCache.set(filename, referenceData);
    return referenceData;
  } catch (error) {
    console.warn(`Error loading reference file ${filename}.yaml:`, error.message);
    return {};
  }
}

/**
 * The year a reference is shown with. An old work that we read in a later edition shows
 * both, the way APA does: "before 212 BC/1897"
 * @param {Object} ref - Reference object
 * @param {string} [unknown] - What to show when the reference has no year
 * @returns {string|number|undefined}
 */
function shownYear(ref, unknown) {
  const year = ref.year || unknown;
  return ref.orig_year ? `${ref.orig_year}/${year}` : year;
}

/**
 * Format a single reference for display
 * @param {Object} ref - Reference object
 * @param {string} key - Reference key
 * @returns {string} - Formatted reference
 */
function formatReference(ref, key) {
  if (!ref) return `[Unknown reference: ${key}]`;

  const authors = ref.authors || "Unknown Author";
  const year = shownYear(ref, "Unknown Year");
  // A title that ends in a full stop of its own ("... Century B.C.") shares it with the one that follows
  const title = (ref.title || "Untitled").replace(/\.$/, "");

  let formatted = `<div id="${key}" class="reference">
    <span class="ref-author-list">${listedAuthors(authors)} (${year}).</span>
    <i>${title}</i>`;

  if (ref.type === "article" && ref.journal) {
    formatted += `. <i>${ref.journal}</i>`;
    if (ref.volume) formatted += ` <b>${ref.volume}</b>`;
    if (ref.issue) formatted += `(${ref.issue})`;
    if (ref.pages) formatted += `, ${ref.pages}`;
  } else if (ref.type === "book") {
    if (ref.edition) formatted += `. ${ref.edition}`;
    if (ref.publisher) formatted += `. ${ref.publisher}`;
    if (ref.pages) formatted += `. ${ref.pages}`;
  } else if (ref.type === "chapter") {
    formatted += `. In <i>${ref.book_title}</i>`;
    if (ref.editors) formatted += `, ed. ${ref.editors}`;
    if (ref.pages) formatted += `, ${ref.pages}`;
    if (ref.publisher) formatted += `. ${ref.publisher}`;
  } else if (ref.type === "thesis") {
    // "MSc thesis, University of Waterloo"
    formatted += `. ${ref.degree ? `${ref.degree} thesis` : "Thesis"}`;
    if (ref.institution) formatted += `, ${ref.institution}`;
  } else if (ref.type === "report") {
    if (ref.series) formatted += `. ${ref.series}`;
    if (ref.institution) formatted += `, ${ref.institution}`;
  } else if (ref.type === "preprint") {
    if (ref.arxiv) formatted += `. ${ref.arxiv}`;
    else if (ref.journal) formatted += `. <i>${ref.journal}</i>`;
  }

  formatted += ".";

  // Add links, styled like the publication buttons on the landing page
  const button = (href, label) =>
    `<a href="${href}" target="_blank" class="publication-button">${label}</a>`;
  const links = [];
  if (ref.doi) links.push(button(ref.doi, "doi"));
  if (ref.url) links.push(button(ref.url, "url"));
  if (ref.pdf) links.push(button(ref.pdf, "pdf"));
  if (ref.source) {
    // One scan, or several named ones like {NOAA: url, "Woods Hole": url}, shown as "source: NOAA"
    if (typeof ref.source === "string") links.push(button(ref.source, "source"));
    else
      for (const [name, href] of Object.entries(ref.source))
        links.push(button(href, `source: ${name}`));
  }

  if (links.length > 0) {
    formatted += ` ${links.join(" ")}`;
  }

  // Anything worth knowing about the PDF itself, such as pages taken from two scans
  if (ref.note) formatted += `\n    <div class="ref-note">${ref.note}</div>`;

  formatted += "\n</div>";
  return formatted;
}

// Matches @citet[...] and @citep[...], e.g. @citep[key], @citet[key, p. 86], @citep[key1; key2]
const citationRegex = /@cite([tp])\[([^\]]+)\]/g;

/**
 * Parse the inside of a citation, e.g. "freitag1973; koshy2001, p. 86", into
 * keys, each with an optional locator (whatever follows the key's first comma)
 * @param {string} keysString - The text between "[" and "]"
 * @returns {{key: string, locator: string}[]}
 */
export function parseCitationKeys(keysString) {
  return keysString.split(";").map((part) => {
    const [key, ...locator] = part.split(",");
    return { key: key.trim(), locator: locator.join(",").trim() };
  });
}

/**
 * Split text into its plain-text pieces and its citations, in order. Each citation
 * records whether it is textual (@citet) or parenthetical (@citep).
 * @param {string} text - Text that may contain citations
 * @returns {Array<{type: "text", content: string} | {type: "citation", textual: boolean, cites: {key: string, locator: string}[]}>}
 */
export function splitCitations(text) {
  const pieces = [];
  let last = 0;
  for (const match of text.matchAll(citationRegex)) {
    if (match.index > last) pieces.push({ type: "text", content: text.slice(last, match.index) });
    pieces.push({
      type: "citation",
      textual: match[1] === "t",
      cites: parseCitationKeys(match[2]),
    });
    last = match.index + match[0].length;
  }
  if (last < text.length) pieces.push({ type: "text", content: text.slice(last) });
  return pieces;
}

/**
 * The pieces of an author list of "Surname, Initials" pairs separated by commas and an
 * optional "&": "Angell, I. O., & Godwin, H. J." gives ["Angell", "I. O.", "Godwin", "H. J."]
 * @param {string} authors - Author list as written in the reference file
 * @returns {string[]} - Surnames and initials, alternating
 */
function authorParts(authors) {
  return authors
    .replace(/&/g, ",")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

/**
 * Surnames from an author list, e.g. "Angell, I. O., & Godwin, H. J." gives ["Angell", "Godwin"]
 * @param {string} authors - Author list as written in the reference file
 * @returns {string[]} - Surnames in order
 */
function surnames(authors) {
  return authorParts(authors).filter((_, i) => i % 2 === 0);
}

// A reference entry lists up to this many authors. A longer list, like the 44 authors of a
// community review, shows only the first one and "et al.", while the reference file keeps all.
const MAX_LISTED_AUTHORS = 20;

/**
 * The authors as a reference entry shows them: all of them, or "Silvano, A., et al." for
 * more than MAX_LISTED_AUTHORS
 * @param {string} authors - Author list as written in the reference file
 * @returns {string}
 */
export function listedAuthors(authors) {
  const parts = authorParts(authors);
  if (parts.length <= 2 * MAX_LISTED_AUTHORS) return authors;
  return `${parts[0]}, ${parts[1]}, et al.`;
}

/**
 * The authors part of a citation: "Koshy", "Angell & Godwin", or "Findley et al." for
 * three or more authors
 * @param {Object} ref - Reference object
 * @returns {string}
 */
function citationAuthors(ref) {
  const names = surnames(ref.authors || "Unknown");
  return names.length > 2 ? `${names[0]} et al.` : names.join(" & ");
}

/**
 * Parenthetical citation text, without the parentheses: "Angell & Godwin, 1977",
 * followed by any locator as in "Koshy, 2001, p. 86"
 * @param {Object} ref - Reference object
 * @param {string} [locator] - Optional locator such as "p. 86"
 * @returns {string}
 */
export function formatCitep(ref, locator = "") {
  if (!ref) return "[Unknown]";
  const year = shownYear(ref, "Unknown");
  return locator
    ? `${citationAuthors(ref)}, ${year}, ${locator}`
    : `${citationAuthors(ref)}, ${year}`;
}

/**
 * Textual citation text: "Angell & Godwin (1977)", with any locator inside the
 * parentheses as in "Koshy (2001, p. 86)"
 * @param {Object} ref - Reference object
 * @param {string} [locator] - Optional locator such as "p. 86"
 * @returns {string}
 */
export function formatCitet(ref, locator = "") {
  if (!ref) return "[Unknown]";
  const year = shownYear(ref, "Unknown");
  return locator
    ? `${citationAuthors(ref)} (${year}, ${locator})`
    : `${citationAuthors(ref)} (${year})`;
}

/**
 * Custom markdown-it plugin for citations
 */
export function markdownItCitations(md, options = {}) {
  const defaultOptions = {
    defaultReferenceFile: "references",
    citationClass: "citation",
    ...options,
  };

  // Bibliography marker regex to match [[bibliography]] or [[bibliography:filename]]
  const bibliographyRegex = /^\[\[bibliography(?::([^\]]+))?\]\]/gm;

  md.core.ruler.after("inline", "citations", function (state) {
    const pageUrl = state.env.page?.url || "default";

    if (!pageCitations.has(pageUrl)) {
      pageCitations.set(pageUrl, new Set());
    }

    const usedCitations = pageCitations.get(pageUrl);
    const referenceFile = state.env.referenceFile || defaultOptions.defaultReferenceFile;

    // A group of citation links: "(Freitag, 1973; Koshy, 2001, p. 86)" for @citep or
    // "Freitag (1973); Koshy (2001, p. 86)" for @citet
    function renderCitation(cites, textual) {
      const references = loadReferences(referenceFile);
      const format = textual ? formatCitet : formatCitep;

      const citationParts = cites.map(({ key, locator }) => {
        const ref = references[key];
        if (!ref) {
          console.warn(`Citation key "${key}" not found in ${referenceFile}.yaml`);
          return `<span class="citation-missing">[${key}]</span>`;
        }

        usedCitations.add(key);
        const tooltipData = JSON.stringify({
          type: ref.type || "",
          title: ref.title,
          authors: ref.authors && listedAuthors(ref.authors),
          year: shownYear(ref),
          // what the hover card shows after the title: for a thesis, where it was written
          journal:
            ref.journal || ref.publisher || (ref.type === "thesis" && ref.institution) || "",
          doi: ref.doi || ref.url || "",
        }).replace(/'/g, "&#39;");

        return `<a href="#${key}" class="${defaultOptions.citationClass}" data-tooltip='${tooltipData}'>${md.utils.escapeHtml(format(ref, locator))}</a>`;
      });

      const citations = citationParts.join("; ");
      return textual ? citations : `(${citations})`;
    }

    for (const token of state.tokens) {
      if (token.type !== "inline" || !token.children) continue;

      // Split each text token around its citations rather than turning it all
      // into HTML. The text in between stays text, so markdown-it still escapes
      // it and later rules (like the @benchmark shortcodes) still process it.
      token.children = token.children.flatMap((child) => {
        if (child.type !== "text" || !child.content.includes("@cite")) return [child];

        return splitCitations(child.content).map((piece) => {
          const isText = piece.type === "text";
          const pieceToken = new state.Token(isText ? "text" : "html_inline", "", 0);
          pieceToken.content = isText ? piece.content : renderCitation(piece.cites, piece.textual);
          pieceToken.level = child.level;
          return pieceToken;
        });
      });
    }

    return false;
  });

  // Reference marker processing: swaps each [[reference:key]] paragraph for that
  // reference, and notes its key so the bibliography below can leave it out
  const referenceRegex = /^\[\[reference:([^\]]+)\]\]$/;

  md.core.ruler.after("citations", "reference", function (state) {
    const referenceFile = state.env.referenceFile || defaultOptions.defaultReferenceFile;

    for (let i = 0; i < state.tokens.length; i++) {
      if (state.tokens[i].type !== "paragraph_open") continue;

      const match = referenceRegex.exec(state.tokens[i + 1].content.trim());
      if (!match) continue;

      const key = match[1].trim();
      const ref = loadReferences(referenceFile)[key];
      if (!ref) console.warn(`Reference key "${key}" not found in ${referenceFile}.yaml`);

      const htmlToken = new state.Token("html_block", "", 0);
      htmlToken.content = `<div class="featured-reference">\n${formatReference(ref, key)}\n</div>\n`;
      htmlToken.level = state.tokens[i].level;
      htmlToken.meta = { referenceKey: key };
      state.tokens.splice(i, 3, htmlToken);
    }

    return false;
  });

  // Bibliography marker processing
  md.core.ruler.after("reference", "bibliography", function (state) {
    const pageUrl = state.env.page?.url || "default";

    for (let i = 0; i < state.tokens.length; i++) {
      const token = state.tokens[i];

      if (token.type === "paragraph_open") {
        const nextToken = state.tokens[i + 1];
        if (nextToken && nextToken.type === "inline" && nextToken.children) {
          for (let j = 0; j < nextToken.children.length; j++) {
            const child = nextToken.children[j];

            if (child.type === "text" && bibliographyRegex.test(child.content)) {
              bibliographyRegex.lastIndex = 0; // Reset regex
              const match = bibliographyRegex.exec(child.content);

              if (match) {
                // Extract reference file from marker or use default
                const referenceFile =
                  match[1] || state.env.referenceFile || defaultOptions.defaultReferenceFile;

                // Generate bibliography using the stored citations for this page
                const usedCitations = pageCitations.get(pageUrl);
                let bibliography = "";

                if (usedCitations && usedCitations.size > 0) {
                  const references = loadReferences(referenceFile);
                  const shownKeys = new Set(state.tokens.map((t) => t.meta?.referenceKey));
                  const sortedKeys = Array.from(usedCitations)
                    .filter((key) => !shownKeys.has(key))
                    .sort();

                  bibliography = '<div class="references">\n';
                  for (const key of sortedKeys) {
                    const ref = references[key];
                    if (ref) {
                      bibliography += formatReference(ref, key) + "\n";
                    }
                  }
                  bibliography += "</div>";
                }

                // Replace the paragraph tokens with HTML token
                const htmlToken = new state.Token("html_block", "", 0);
                htmlToken.content = bibliography;
                htmlToken.level = token.level;

                // Replace paragraph_open, inline, and paragraph_close tokens with HTML
                state.tokens.splice(i, 3, htmlToken);

                // Reset regex for safety
                bibliographyRegex.lastIndex = 0;
                break;
              }
            }
          }
        }
      }
    }

    return false;
  });

  // Store references in state for later use in bibliography generation
  md.renderer.rules.citations = function () {
    return "";
  };
}

/**
 * Generate bibliography HTML for used citations
 * @param {string} pageUrl - Page URL to get citations for
 * @param {string} referenceFile - Reference file name (without .yaml)
 * @returns {string} - HTML bibliography
 */
export function generateBibliography(pageUrl, referenceFile = "references") {
  const usedCitations = pageCitations.get(pageUrl);

  // If no citations collected from markdown processing, return empty
  if (!usedCitations || usedCitations.size === 0) {
    return "";
  }

  const references = loadReferences(referenceFile);
  const sortedKeys = Array.from(usedCitations).sort();

  let bibliography = '<div class="references">\n';

  for (const key of sortedKeys) {
    const ref = references[key];
    if (ref) {
      bibliography += formatReference(ref, key) + "\n";
    } else {
      console.warn(`Reference not found: ${key}`);
    }
  }

  bibliography += "</div>";

  return bibliography;
}

/**
 * Generate bibliography by scanning HTML content for citations
 * @param {string} htmlContent - HTML content to scan for citations
 * @param {string} referenceFile - Reference file name (without .yaml)
 * @returns {string} - HTML bibliography
 */
export function generateBibliographyFromContent(htmlContent, referenceFile = "references") {
  // Extract citation keys from citation links (both orders: href first or class first)
  const citationRegex =
    /(?:href="#([^"]+)"[^>]*class="citation"|class="citation"[^>]*href="#([^"]+)")/g;
  const citationKeys = new Set();

  let match;
  while ((match = citationRegex.exec(htmlContent)) !== null) {
    // match[1] is for href-first pattern, match[2] is for class-first pattern
    const key = match[1] || match[2];
    citationKeys.add(key);
  }

  if (citationKeys.size === 0) {
    return "";
  }

  const references = loadReferences(referenceFile);
  const sortedKeys = Array.from(citationKeys).sort();

  let bibliography = '<div class="references">\n';

  for (const key of sortedKeys) {
    const ref = references[key];
    if (ref) {
      bibliography += formatReference(ref, key) + "\n";
    } else {
      console.warn(`Reference not found: ${key}`);
    }
  }

  bibliography += "</div>";

  return bibliography;
}

/**
 * Clear all module-level citation caches. Wired to Eleventy's
 * `eleventy.before` event so watch-mode rebuilds pick up reference-file
 * edits and drop citations removed from posts.
 */
export function clearCitationCaches() {
  pageCitations.clear();
  referenceCache.clear();
}
