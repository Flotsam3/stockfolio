import { getCookie, run, showPreferences } from "vanilla-cookieconsent";
import { getConfiguredWebsiteId, updateUmamiConsent } from "./umami";

const ANALYTICS = "analytics";
const privacyLink = '<a href="/privacy">Privacy Policy</a>';

let initialization: ReturnType<typeof run> | undefined;

export function startCookieConsent() {
   if (!initialization) {
      const websiteId = getConfiguredWebsiteId();
      // A choice made while analytics was unavailable cannot enable it in a later build.
      const revision = websiteId ? 1 : 0;
      const analyticsDescription = websiteId
         ? "If you opt in, Umami counts visits to selected Stockfolio pages. It receives only general page paths and technical connection data."
         : "Optional analytics is currently disabled on this site.";

      const updateAnalytics = () => updateUmamiConsent(websiteId, () => {
         const { categories, revision: savedRevision } = getCookie();
         return savedRevision === revision && categories?.includes(ANALYTICS) === true;
      });

      initialization = run({
         mode: "opt-in",
         disablePageInteraction: false,
         manageScriptTags: false,
         revision,
         cookie: { name: "stockfolio_consent", domain: "", expiresAfterDays: 182 },
         categories: {
            necessary: { enabled: true, readOnly: true },
            [ANALYTICS]: { enabled: false },
         },
         guiOptions: {
            consentModal: { layout: "box", position: "bottom right", equalWeightButtons: true },
            preferencesModal: { layout: "box", equalWeightButtons: true },
         },
         language: {
            default: "en",
            translations: {
               en: {
                  consentModal: {
                     title: "Privacy settings",
                     description: `Stockfolio uses necessary cookies to keep you signed in and remember your choice. ${analyticsDescription}`,
                     acceptAllBtn: "Accept all",
                     acceptNecessaryBtn: "Necessary only",
                     showPreferencesBtn: "Customize settings",
                     footer: privacyLink,
                  },
                  preferencesModal: {
                     title: "Privacy settings",
                     acceptAllBtn: "Accept all",
                     acceptNecessaryBtn: "Necessary only",
                     savePreferencesBtn: "Save settings",
                     closeIconLabel: "Close privacy settings",
                     sections: [
                        { description: `You can change your choice anytime using Privacy settings in the footer. ${privacyLink}` },
                        { title: "Necessary", description: "Keeps sign-in working and remembers your privacy settings.", linkedCategory: "necessary" },
                        { title: "Analytics", description: analyticsDescription, linkedCategory: ANALYTICS },
                     ],
                  },
               },
            },
         },
         onConsent: updateAnalytics,
         onChange: updateAnalytics,
      });
   }

   return initialization;
}

export async function openPrivacySettings() {
   await startCookieConsent();
   showPreferences();
}
