/**
 * Every page except the home page lives in its own chunk, so visitors don't download
 * pages they haven't opened. A page is loaded before it is rendered (rather than
 * suspending), so the prerendered HTML is never swapped for an empty placeholder.
 */
import type { Route } from "@/hooks/useRoute";

type Pages = Partial<
  typeof import("./components/pages/ContactPage") &
    typeof import("./components/pages/ContentPage") &
    typeof import("./components/pages/CreatorsPage") &
    typeof import("./components/pages/LinkedInPage") &
    typeof import("./components/pages/QuestionPage") &
    typeof import("./components/pages/QuestionsPage") &
    typeof import("./components/pages/ReferralPage")
>;

/** Components available to render, filled by loadPage. */
export const PAGES: Pages = {};

const LOADERS: Record<Exclude<Route["name"], "home">, () => Promise<Pages>> = {
  contact: () => import("./components/pages/ContactPage"),
  content: () => import("./components/pages/ContentPage"),
  creators: () => import("./components/pages/CreatorsPage"),
  linkedin: () => import("./components/pages/LinkedInPage"),
  question: () => import("./components/pages/QuestionPage"),
  questions: () => import("./components/pages/QuestionsPage"),
  referral: () => import("./components/pages/ReferralPage"),
};

export async function loadPage(name: Route["name"]): Promise<void> {
  if (name !== "home") Object.assign(PAGES, await LOADERS[name]());
}
