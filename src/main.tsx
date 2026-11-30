import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { loadContent } from "./content/load";
import { parsePath } from "./hooks/useRoute";
import { loadPage } from "./pages";

const trim = (value: string) => value.replace(/\/+$/, "") || "/";

// A page's code, and a content page's text, arrive in their own chunks. Rendering only once they
// are here means the prerendered page is never swapped for an empty one, and stays readable if a
// fetch fails.
const path = window.location.pathname;
Promise.all([loadContent(path), loadPage(parsePath(path).name)]).then(() => {
  const root = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );
  // Keep the prerendered elements, so nothing is painted twice. The dev server, 404.html and a
  // fallback page served for some other address have no matching markup and render from scratch.
  if (root.dataset.path !== undefined && trim(root.dataset.path) === trim(path)) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
