/**
 * Build-time server rendering, used only by scripts/prerender.mjs so each page's
 * HTML contains its headings, copy and links before any JavaScript runs. The
 * browser hydrates this markup, so a first render must not depend on the browser.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { type ContentData, primeContent } from "./content";
import { loadPage } from "./pages";

primeContent(Object.values(import.meta.glob<ContentData>("./content/pages/*.json", { eager: true, import: "default" })));

/** Loads every page's code; call once before render. Not a top-level await: the page chunks import this module. */
export const prepare = () =>
  Promise.all((["contact", "content", "creators", "linkedin", "question", "questions", "referral"] as const).map(loadPage));

export { CONTENT } from "./content";

export { QUESTIONS } from "./data/questions";
export { seoForRoute } from "./seo/routes";
export { describe, OG_IMAGE, SITE_NAME, TWITTER_HANDLE, urlFor } from "./seo/seo";

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
}
