import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { appHref } from "./routes.js";
import "./shaders/community.css";
import "./styles.css";

const redirect = new URLSearchParams(window.location.search).get("p");
if (redirect && redirect.startsWith("/")) {
  const target = new URL(redirect, window.location.origin);
  window.history.replaceState({}, "", `${appHref(target.pathname)}${target.search}${target.hash}`);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
