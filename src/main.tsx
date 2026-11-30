import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { loadContent } from "./content/load";
import { parsePath } from "./hooks/useRoute";
import { loadPage } from "./pages";

// A page's code, and a content page's text, arrive in their own chunks. Rendering only once they
// are here means the prerendered page is never swapped for an empty one, and stays readable if a
// fetch fails.
const path = window.location.pathname;
Promise.all([loadContent(path), loadPage(parsePath(path).name)]).then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
