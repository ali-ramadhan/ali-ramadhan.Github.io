import { test } from "node:test";
import assert from "node:assert/strict";
import markdownIt from "markdown-it";
import {
  formatCitep,
  formatCitet,
  listedAuthors,
  markdownItCitations,
  parseCitationKeys,
  splitCitations,
} from "../config/citations.js";

// The references the tests below cite, in test/fixtures/references.yaml. Pages name their
// reference file relative to _data/references, hence the "../.."
const referenceFile = "../../test/fixtures/references";

test("parseCitationKeys splits keys on semicolons and takes a locator after the first comma", () => {
  assert.deepEqual(parseCitationKeys("freitag1973"), [{ key: "freitag1973", locator: "" }]);
  assert.deepEqual(parseCitationKeys("freitag1973; koshy2001, p. 86"), [
    { key: "freitag1973", locator: "" },
    { key: "koshy2001", locator: "p. 86" },
  ]);
  // Only the first comma separates the key, so a locator can have commas of its own
  assert.deepEqual(parseCitationKeys("koshy2001, pp. 86, 88"), [
    { key: "koshy2001", locator: "pp. 86, 88" },
  ]);
});

test("splitCitations keeps the text around each citation, in order, and whether it is textual", () => {
  assert.deepEqual(
    splitCitations("If $a < b$ & @citep[freitag1973] then @citet[koshy2001, p. 86]."),
    [
      { type: "text", content: "If $a < b$ & " },
      { type: "citation", textual: false, cites: [{ key: "freitag1973", locator: "" }] },
      { type: "text", content: " then " },
      { type: "citation", textual: true, cites: [{ key: "koshy2001", locator: "p. 86" }] },
      { type: "text", content: "." },
    ]
  );
});

test("splitCitations leaves text without a complete citation alone", () => {
  assert.deepEqual(splitCitations("no citations here"), [
    { type: "text", content: "no citations here" },
  ]);
  assert.deepEqual(splitCitations("an unclosed @citep[freitag1973"), [
    { type: "text", content: "an unclosed @citep[freitag1973" },
  ]);
  // The old [@key] syntax is plain text
  assert.deepEqual(splitCitations("[@freitag1973]"), [{ type: "text", content: "[@freitag1973]" }]);
  assert.deepEqual(splitCitations("@citep[freitag1973]@citet[koshy2001]"), [
    { type: "citation", textual: false, cites: [{ key: "freitag1973", locator: "" }] },
    { type: "citation", textual: true, cites: [{ key: "koshy2001", locator: "" }] },
  ]);
});

test("formatCitep and formatCitet show the authors and year in author-year style", () => {
  const ref = { authors: "Dickey, D. A., & Fuller, W. A.", year: 1979 };
  assert.equal(formatCitep(ref), "Dickey & Fuller, 1979");
  assert.equal(formatCitep(ref, "p. 428"), "Dickey & Fuller, 1979, p. 428");
  assert.equal(formatCitet(ref), "Dickey & Fuller (1979)");
  assert.equal(formatCitet(ref, "p. 428"), "Dickey & Fuller (1979, p. 428)");

  const single = { authors: "Koshy, Thomas", year: 2001 };
  assert.equal(formatCitep(single), "Koshy, 2001");
  assert.equal(formatCitet(single), "Koshy (2001)");

  // Three or more authors, with or without a comma before the "&"
  const three = { authors: "Ham, Y. G., Kim, J. H. & Luo, J. J.", year: 2019 };
  assert.equal(formatCitep(three), "Ham et al., 2019");
  assert.equal(formatCitet(three), "Ham et al. (2019)");
  const four = {
    authors: "Kwiatkowski, D., Phillips, P. C. B., Schmidt, P., Shin, Y.",
    year: 1992,
  };
  assert.equal(formatCitep(four), "Kwiatkowski et al., 1992");

  assert.equal(formatCitep(undefined), "[Unknown]");
  assert.equal(formatCitet(undefined), "[Unknown]");
});

test("[[reference:key]] shows a reference in place and [[bibliography]] leaves it out", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render(
    "[[reference:deacon1933]]\n\nSee @citet[deacon1933] and @citep[marshall2012].\n\n[[bibliography]]",
    { referenceFile, page: { url: "/reference-marker-test/" } }
  );

  const ids = [...html.matchAll(/<div id="([^"]+)" class="reference">/g)].map((match) => match[1]);
  assert.deepEqual(ids, ["deacon1933", "marshall2012"]);
  assert.ok(html.indexOf('id="deacon1933"') < html.indexOf("See "));
  assert.ok(!html.includes("[["));
});

test("a reference with more than 20 authors shows only the first one, and its citation says et al.", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render("See @citep[silvano2023].\n\n[[bibliography]]", {
    referenceFile,
    page: { url: "/long-author-list-test/" },
  });

  assert.match(html, /\(<a [^>]*>Silvano et al\., 2023<\/a>\)/);
  assert.match(html, /<span class="ref-author-list">Silvano, A\., et al\. \(2023\)\.<\/span>/);
  assert.ok(!html.includes("Purkey"));
});

test("listedAuthors keeps lists of up to 20 authors whole", () => {
  const twenty = Array.from({ length: 20 }, (_, i) => `Author${i}, A.`).join(", ");
  assert.equal(listedAuthors(twenty), twenty);
  assert.equal(listedAuthors(`${twenty}, & Last, Z.`), "Author0, A., et al.");
  assert.equal(listedAuthors("Koshy, T."), "Koshy, T.");
});

test("a reference's note on its PDF goes under it, in the text and in the bibliography alike", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render(
    "[[reference:deacon1937b]]\n\nSee @citep[deacon1937a].\n\n[[bibliography]]",
    {
      referenceFile,
      page: { url: "/reference-note-test/" },
    }
  );

  const notes = [...html.matchAll(/<div class="ref-note">([^<]+)<\/div>/g)].map(
    (match) => match[1]
  );
  assert.equal(notes.length, 2);
  assert.match(notes[0], /erratum to Table IV issued in 1938/);
  assert.match(notes[1], /Woods Hole/);
});

test("a reference can link to several scans, each with its own button", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render("[[reference:deacon1937a]]\n\n[[reference:deacon1933]]", {
    referenceFile,
    page: { url: "/several-sources-test/" },
  });

  const buttons = [
    ...html.matchAll(/<a href="([^"]+)" target="_blank" class="publication-button">([^<]+)<\/a>/g),
  ];
  const labels = buttons.map((match) => match[2]);
  assert.deepEqual(labels, ["pdf", "source: NOAA", "source: Woods Hole", "pdf", "source"]);
  assert.match(buttons[2][1], /discoveryreports15inst/);
});

test("a title that ends in a full stop is not followed by a second one", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render("[[reference:scott1927]]", {
    referenceFile,
    page: { url: "/title-full-stop-test/" },
  });

  assert.match(html, /Seventeenth Century B\.C<\/i>\. <i>The British Museum Quarterly<\/i>/);
});

test("an old work shows its original date before its edition's, in its reference and its citations", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render(
    "[[reference:archimedes1897]]\n\nSee @citet[archimedes1897] and @citep[archimedes1897].",
    {
      referenceFile,
      page: { url: "/old-work-test/" },
    }
  );

  assert.match(
    html,
    /Archimedes \(before 212 BC\/1897\)\.<\/span>\s*<i>On Floating Bodies<\/i>\. In <i>The Works of Archimedes<\/i>, ed\. T\. L\. Heath, 253–300\. Cambridge University Press\./
  );
  assert.match(html, />Archimedes \(before 212 BC\/1897\)<\/a>/);
  assert.match(html, /\(<a [^>]*>Archimedes, before 212 BC\/1897<\/a>\)/);
});

test("a thesis names its degree and where it was written, in its reference and its hover card", () => {
  const md = markdownIt().use(markdownItCitations);
  const html = md.render("See @citep[ramadhan2017].\n\n[[bibliography]]", {
    referenceFile,
    page: { url: "/thesis-test/" },
  });

  assert.match(html, /Coulomb explosion imaging<\/i>\. MSc thesis, University of Waterloo\./);
  const card = JSON.parse(html.match(/data-tooltip='([^']+)'/)[1].replace(/&quot;/g, '"'));
  assert.equal(card.type, "thesis");
  assert.equal(card.journal, "University of Waterloo");
});
