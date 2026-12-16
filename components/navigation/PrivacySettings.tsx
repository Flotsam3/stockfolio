"use client";

import { useEffect } from "react";
import { openPrivacySettings, startCookieConsent } from "@/libs/consent/cookieConsent";

export function CookieConsent() {
   useEffect(() => {
      void startCookieConsent();
   }, []);

   return null;
}

export function PrivacySettingsButton() {
   return (
      <button type="button" aria-haspopup="dialog" className="transition-colors hover:text-[#facc15]" onClick={openPrivacySettings}>
         Privacy settings
      </button>
   );
}
