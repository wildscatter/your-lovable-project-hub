import posthog from "posthog-js";

const token = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as string | undefined;
const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined;

// Browser-only: this module is imported from main.tsx, never from the SSR entry.
if (typeof window !== "undefined") {
  if (token) {
    posthog.init(token, {
      api_host: host || undefined,
      defaults: "2025-05-24",
      // Global error tracking: wraps window.onerror and window.onunhandledrejection.
      capture_exceptions: true,
      // Structured logs sent only through posthog.logger.* calls (console capture stays off).
      logs: {
        serviceName: "your-lovable-project-hub-web",
        environment: import.meta.env.MODE,
      },
    });
  } else if (import.meta.env.DEV) {
    console.error(
      "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
    );
  }
}

export default posthog;
