import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { analyticsOn, track } from "./analytics";
import { listenForInstallOffer } from "./ui/install";
import { openedAsApp } from "./ui/splash";
import "@fontsource/anton";
import "@fontsource/press-start-2p";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/700.css";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element in index.html");

// The browser may offer to install right after loading: keep the offer for
// the "Install app" link (ui/install.ts).
listenForInstallOffer(window);

// One per page load, saying whether it was opened as the installed app
// (does nothing unless analytics is on, src/analytics.ts).
track({ name: "visit", app: openedAsApp((query) => window.matchMedia(query), window.navigator as { standalone?: boolean }) });
// Android and computers say when the app was installed; iPhones don't.
if (analyticsOn) window.addEventListener("appinstalled", () => track({ name: "install" }));

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
