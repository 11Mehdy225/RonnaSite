import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.jsx";
import "./styles/globals.css";
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "./components/utils/ErrorBoundary.jsx";

const PRELOAD_RECOVERY_KEY = "rg-preload-recovery";

window.addEventListener("vite:preloadError", (event) => {
  const previousAttempt = Number(window.sessionStorage.getItem(PRELOAD_RECOVERY_KEY) || 0);
  const now = Date.now();

  if (!previousAttempt || now - previousAttempt > 60_000) {
    event.preventDefault();
    window.sessionStorage.setItem(PRELOAD_RECOVERY_KEY, String(now));
    window.location.reload();
  } else if (window.location.pathname !== "/") {
    event.preventDefault();
    window.location.replace("/");
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <HelmetProvider>
    <BrowserRouter future={{ v7_startTransition: true }}>
      <ErrorBoundary><App /></ErrorBoundary>
    </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
