import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import posthog from "posthog-js";
import "./index.css";
// Homepage styles ship in the entry CSS (linked in <head>) so the prerendered page paints styled.
import "./pages/vip-home.css";

// Analytics starts after the page hydrates (see below), so the route code loads first.
function initAnalytics() {
  const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;
  if (posthogToken && posthogHost) {
    posthog.init(posthogToken, {
      // In production this is "/ingest": the first-party proxy in worker/index.js, so ad blockers don't drop visitors.
      api_host: posthogHost,
      // Links in the PostHog toolbar and errors must still point at the real PostHog app.
      ui_host: "https://us.posthog.com",
      defaults: "2025-05-24",
      // Every visitor gets a person profile, not only identified ones, so every user shows up in PostHog.
      person_profiles: "always",
      session_recording: {
        maskAllInputs: true,
      },
      loaded: (ph) => {
        // Record every session. The project's replay trigger waits for a $pageview that fires before the
        // recorder has loaded, which left every recording stuck in "buffering" and never saved.
        ph.startSessionRecording({ sampling: true, linked_flag: true, url_trigger: true, event_trigger: true });
      },
      // Autocapture uncaught errors (window.onerror / unhandledrejection) as $exception events.
      capture_exceptions: true,
      // Structured logs via posthog.logger only; console output is not forwarded.
      logs: {
        serviceName: "wildscatter-web",
        environment: import.meta.env.MODE,
      },
    });
    posthog.logger.info("app booted", { path: window.location.pathname });
  } else if (import.meta.env.DEV) {
    const missing = !posthogToken ? "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN" : "VITE_PUBLIC_POSTHOG_HOST";
    console.error(
      new Error(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      ),
    );
  }
}

const root = document.getElementById("root")!;
// Keep account and secondary-page code out of the initial homepage download.
const appModule = window.location.pathname === "/" ? import("./HomeApp") : import("./App");
appModule.then(({ default: App }) => {
  const app = <HelmetProvider><App /></HelmetProvider>;
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
  // Analytics starts after hydration so it doesn't delay the page becoming interactive.
  initAnalytics();
});
