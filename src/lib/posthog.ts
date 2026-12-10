import posthog from "posthog-js";

const token = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as string | undefined;
const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined;

const missingConfigMessage = (name: string) =>
  `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`;

if (typeof window !== "undefined") {
  if (token && host) {
    posthog.init(token, {
      api_host: host,
      // Single-page app: record a $pageview on every client-side route change.
      capture_pageview: "history_change",
      // Global handler: captures uncaught errors and unhandled promise rejections as $exception events.
      capture_exceptions: true,
      // Structured logs sent via posthog.logger only; console output is not captured.
      logs: {
        serviceName: "your-lovable-project-hub-web",
        environment: import.meta.env.MODE,
      },
    });
  } else if (import.meta.env.DEV) {
    if (!token) throw new Error(missingConfigMessage("VITE_PUBLIC_POSTHOG_PROJECT_TOKEN"));
    throw new Error(missingConfigMessage("VITE_PUBLIC_POSTHOG_HOST"));
  }
}

export default posthog;
