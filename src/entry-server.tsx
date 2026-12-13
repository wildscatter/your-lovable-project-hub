import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { AppContent } from "./App";
import { HomeContent } from "./HomeApp";

export const publicRoutes = [
  "/", "/privacy-policy",
];
/** Sitemap <lastmod> for routes with a known edit date. */
export const lastModified: Record<string, string> = {};

export const privateRoutes: string[] = [];

export function render(url: string) {
  const context = {} as { helmet: HelmetServerState };
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>{url === "/" ? <HomeContent /> : <AppContent />}</StaticRouter>
    </HelmetProvider>
  );
  const { helmet } = context;
  const head = helmet.title.toString() + helmet.meta.toString() + helmet.link.toString() + helmet.script.toString();
  return { html, head };
}
