import path from "path";
import EleventyVitePlugin from "@11ty/eleventy-plugin-vite";
import legacy from "@vitejs/plugin-legacy";
import { configureMarkdown } from "./config/markdown.js";
import { processBenchmark } from "./config/benchmark-utils.js";
import { loadRatings, missingRatings } from "./config/pe-difficulty.js";
import { localSolutionsDir, prepareSolutions } from "./config/pe-solutions.js";

export default function (eleventyConfig) {
  // Project Euler posts embed code and benchmark data straight from the commit
  // of ProjectEulerSolutions.jl pinned in pe-solutions.json. Fetch that commit
  // into .cache/ before anything renders; re-pinning triggers a rebuild in
  // --serve mode
  eleventyConfig.on("eleventy.before", () => {
    prepareSolutions();
    // The difficulty ratings are a committed snapshot, so a new post needs a refresh
    for (const number of missingRatings()) {
      console.warn(
        `[pe-difficulty] Problem ${number} has no rating in _data/project-euler/difficulty.json; run npm run pe:difficulty`
      );
    }
  });
  eleventyConfig.addWatchTarget("./pe-solutions.json");
  eleventyConfig.ignores.add(".cache/**");
  eleventyConfig.watchIgnores.add(".cache/**");

  // With PE_SOLUTIONS_DIR set they read a local checkout instead (see
  // config/pe-solutions.js), and --serve rebuilds when its code or benchmark
  // data changes
  const localDir = localSolutionsDir();
  if (localDir) {
    eleventyConfig.addWatchTarget(path.join(localDir, "src"));
    eleventyConfig.addWatchTarget(path.join(localDir, "benchmarks"));
  }

  // Project Euler difficulty ratings (`npm run pe:difficulty` refreshes them),
  // read by the table of problems
  eleventyConfig.addGlobalData("pe_difficulty", () => loadRatings());

  // Build-time date for sitemap and similar use cases
  eleventyConfig.addGlobalData("buildDate", () => new Date());

  // Configure custom markdown extensions and transforms
  configureMarkdown(eleventyConfig);

  // Add date filter to format dates as YYYY-MM-DD
  eleventyConfig.addFilter("dateDisplay", function (dateObj) {
    if (!dateObj) return "";
    const date = new Date(dateObj);
    return date.toISOString().split("T")[0]; // Returns YYYY-MM-DD format
  });

  // Add padStart filter for zero-padding numbers
  eleventyConfig.addFilter("padStart", function (num, length, char) {
    char = char || "0";
    return String(num).padStart(length, char);
  });

  // Add benchmark shortcode for use in templates
  eleventyConfig.addShortcode("benchmark", function (filename, key, displayType = "median_time") {
    return processBenchmark(filename, key, displayType);
  });

  // Add Vite plugin. Note: a root-level vite.config.js is NOT loaded (Vite's
  // root is the plugin's temp build folder), so all Vite options must live here.
  // The plugin also passthrough-copies `publicDir`, whose contents Vite then
  // copies verbatim to the site root — root-level static files (robots.txt,
  // favicons, CNAME, manifest icons) belong in public/, not in passthroughs,
  // which the Vite build step would otherwise discard.
  eleventyConfig.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      clearScreen: false,
      appType: "mpa",
      publicDir: "public",
      server: {
        middlewareMode: true,
      },
      plugins: [
        legacy({
          targets: ["defaults", "not IE 11"],
        }),
      ],
    },
  });

  // Pass through files for Vite to process
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("css");

  // Keep the repo README out of the built site
  eleventyConfig.ignores.add("README.md");

  // Hidden drafts must not be rendered or published at their direct URLs.
  eleventyConfig.addPreprocessor("hidden-drafts", "md", (data, content) => {
    return data.hidden ? false : content;
  });

  // Create a collection for blog posts
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi.getFilteredByGlob("blog/posts/*.md")
      .filter(post => !post.data.hidden)
      .sort((a, b) => {
        return b.date - a.date; // Sort by date, newest first
      });
  });

  // Create a collection for the topic pages of the classic papers post, in the
  // order given by each page's `order`
  eleventyConfig.addCollection("classicPapers", function (collectionApi) {
    return collectionApi.getFilteredByGlob("blog/classic-papers/*.md")
      .filter(topic => !topic.data.hidden)
      .sort((a, b) => a.data.order - b.data.order);
  });

  // Create a collection for Project Euler problems
  eleventyConfig.addCollection("euler", function (collectionApi) {
    return collectionApi.getFilteredByGlob("blog/project-euler/problem-*.md")
      .filter(problem => !problem.data.hidden)
      .sort((a, b) => {
        // Sort by problem number (extracted from filename)
        const aNum = parseInt(a.fileSlug.match(/\d+/)?.[0] || "0");
        const bNum = parseInt(b.fileSlug.match(/\d+/)?.[0] || "0");
        return aNum - bNum;
      });
  });

  // Create a combined collection for navigation (regular + bonus problems)
  eleventyConfig.addCollection("allEuler", function (collectionApi) {
    const regular = collectionApi.getFilteredByGlob("blog/project-euler/problem-*.md")
      .filter(p => !p.data.hidden)
      .sort((a, b) => {
        const aNum = parseInt(a.fileSlug.match(/\d+/)?.[0] || "0");
        const bNum = parseInt(b.fileSlug.match(/\d+/)?.[0] || "0");
        return aNum - bNum;
      });

    const bonus = collectionApi.getFilteredByGlob("blog/project-euler/bonus-*.md")
      .filter(p => !p.data.hidden)
      .sort((a, b) => {
        const aNum = a.data.bonus_problem_number || 0;
        const bNum = b.data.bonus_problem_number || 0;
        return aNum - bNum;
      });

    return [...regular, ...bonus];
  });

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
    },
    // Use Nunjucks for HTML files
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["html", "njk", "md"],
  };
}
