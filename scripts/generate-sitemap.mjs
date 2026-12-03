/**
 * Writes public/sitemap.xml from the app's routes.
 *
 * The question pages come from src/data/questions.ts so the sitemap cannot drift
 * from the pages that actually exist. Runs as part of `npm run build`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = "https://www.amigohelp.ai";

const source = readFileSync(resolve(root, "src/data/questions.ts"), "utf8");

// Each entry in QUESTIONS opens with its slug, and carries the date shown on the page.
const questions = [
  ...source.matchAll(/slug:\s*"([\w-]+)"[\s\S]*?question:\s*"([^"]+)"[\s\S]*?date:\s*"([^"]+)"/g),
].map(([, slug, question, date]) => ({ slug, question, date }));

if (!questions.length) {
  throw new Error("No questions found in src/data/questions.ts — check the slug/date pattern in this script.");
}

/** "Sep 12, 2026" -> "2026-09-12"; anything unparseable is left out rather than guessed. */
function isoDate(value) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString().slice(0, 10);
}

// Blog, docs, comparison and pricing pages carried over from the live site.
const content = JSON.parse(readFileSync(resolve(root, "src/content/manifest.json"), "utf8"));

const urls = [
  { path: "/", priority: "1.0" },
  { path: "/questions/", priority: "0.9" },
  { path: "/linkedin/", priority: "0.8" },
  { path: "/referral/", priority: "0.6" },
  { path: "/creators/", priority: "0.6" },
  { path: "/contact/", priority: "0.5" },
  ...questions.map((q) => ({ path: `/questions/${q.slug}/`, priority: "0.7", lastmod: isoDate(q.date) })),
  ...content.map((page) => ({ path: `${page.path}/`, priority: page.path.split("/").length > 2 ? "0.6" : "0.8", lastmod: page.lastmod })),
];

const body = urls
  .map(({ path, priority, lastmod }) =>
    [
      "  <url>",
      `    <loc>${SITE_URL}${path}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      `    <priority>${priority}</priority>`,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

writeFileSync(resolve(root, "public/sitemap.xml"), xml);

// /llms.txt: the same pages as a plain list, for tools that read it. Google Search ignores it.
const link = (title, path, note) => `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ""}`;
const group = (title, lines) => `## ${title}\n\n${lines.join("\n")}\n`;
const section = (name) => content.filter((page) => page.path.split("/")[1] === name);
const llms = [
  "# Amigo\n",
  "> AI interview copilot and career companion: build a job-ready CV, apply to matched roles and get answers during live interviews.\n",
  group("Main pages", [
    link("Home", "/"),
    link("Interview questions", "/questions/"),
    link("LinkedIn profile score", "/linkedin/"),
    link("Referral program", "/referral/"),
    link("Creator program", "/creators/"),
    link("Contact", "/contact/"),
  ]),
  ...[["pricing", "Pricing"], ["docs", "Docs"], ["compare", "Comparisons"], ["blog", "Blog"]].map(([name, title]) =>
    group(title, section(name).map((page) => link(page.h1, `${page.path}/`, page.description))),
  ),
  group("Interview questions and answers", questions.map((q) => link(q.question, `/questions/${q.slug}/`))),
].join("\n");
writeFileSync(resolve(root, "public/llms.txt"), llms);
console.log(`sitemap.xml: ${urls.length} URLs (${questions.length} question pages, ${content.length} content pages)`);
