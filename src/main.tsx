import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { track } from "./analytics";
import "@fontsource/anton";
import "@fontsource/press-start-2p";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/700.css";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element in index.html");

// One per page load (does nothing unless analytics is on, src/analytics.ts).
track({ name: "visit" });

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
