export const STOCKFOLIO_ORIGIN = "https://stockfolio.ewg-online.de";
export const UMAMI_ORIGIN = "https://umami.ewg-online.de";

const approvedPaths = new Set([
   "/", "/dashboard", "/exchanges", "/fundamentals", "/help",
   "/impressum", "/legal-notice", "/privacy",
]);

export function getAnalyticsWebsiteId(origin: string, environment: string, flag?: string, websiteId?: string) {
   if (environment !== "production" || origin !== STOCKFOLIO_ORIGIN || flag !== "true") return;
   if (websiteId && /^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(websiteId)) {
      return websiteId;
   }
}

export function getPageview(type: string, payload: { url?: unknown; name?: unknown; data?: unknown } | null, website: string) {
   if (type !== "event" || !payload || payload.name !== undefined || payload.data !== undefined || typeof payload.url !== "string" || !payload.url) {
      return null;
   }

   try {
      const page = new URL(payload.url, STOCKFOLIO_ORIGIN);
      if (page.origin !== STOCKFOLIO_ORIGIN) return null;

      const path = /^\/details\/[^/]+\/?$/.test(page.pathname) ? "/details" : page.pathname;
      if (path !== "/details" && !approvedPaths.has(path)) return null;

      // Build a new payload so fields added by Umami cannot expose app data.
      return { website, hostname: page.hostname, url: path };
   } catch {
      return null;
   }
}
