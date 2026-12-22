import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.jsx";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import Terms from "./Terms.jsx";
import Support from "./Support.jsx";
import { LanguageProvider } from "./i18n.jsx";
import "./styles.css";

const pages = {
  "/privacy": PrivacyPolicy,
  "/terms": Terms,
  "/support": Support,
};
const Page = pages[window.location.pathname] || App;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <Page />
      <Analytics />
    </LanguageProvider>
  </StrictMode>,
);

// Keep the loader (#boot, see index.html) on top until the entry page is fully ready:
// entry images (started in index.html), the web-font stylesheet, then the fonts actually used.
// Hard cap so a failing asset can never leave the user on the loader.
const MAX_WAIT_MS = 10000;
const nextFrames = () =>
  new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

const ready = Promise.all([
  window.__boot?.assets,
  window.__boot?.fontsCss,
]).then(async () => {
  await nextFrames();
  await document.fonts?.ready;
});

Promise.race([ready, new Promise((r) => setTimeout(r, MAX_WAIT_MS))]).then(() => {
  const boot = document.getElementById("boot");
  if (!boot) return;
  boot.classList.add("done");
  setTimeout(() => boot.remove(), 700);
});
