import { loadScript } from "vanilla-cookieconsent";
import { getAnalyticsWebsiteId, getPageview, STOCKFOLIO_ORIGIN, UMAMI_ORIGIN } from "./analytics";

type UmamiPageview = Parameters<typeof getPageview>[1];

export function getConfiguredWebsiteId() {
   return getAnalyticsWebsiteId(
      window.location.origin,
      process.env.NODE_ENV,
      process.env.NEXT_PUBLIC_UMAMI_ENABLED,
      process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim(),
   );
}

let trackerRequested = false;

export function updateUmamiConsent(websiteId: string | undefined, hasAnalyticsConsent: () => boolean) {
   if (!websiteId) return;

   if (!hasAnalyticsConsent()) {
      // Reload the current tab to remove the tracker's listeners and history hooks.
      if (trackerRequested) window.location.reload();
      return;
   }

   if (trackerRequested) return;
   trackerRequested = true;

   const browser = window as Window & { umamiConfig?: object };
   browser.umamiConfig = {
      // Read the shared cookie before each send, including after a change in another tab.
      beforeSend: (type: string, payload: UmamiPageview) =>
         hasAnalyticsConsent() ? getPageview(type, payload, websiteId) : null,
   };

   void loadScript(`${UMAMI_ORIGIN}/script.js`, {
      "data-website-id": websiteId,
      "data-domains": new URL(STOCKFOLIO_ORIGIN).hostname,
      "data-exclude-search": "true",
      "data-exclude-hash": "true",
      "data-fetch-credentials": "omit",
      referrerpolicy: "no-referrer",
   }).then((loaded) => {
      trackerRequested = loaded;
   });
}
