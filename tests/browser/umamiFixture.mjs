// Test double for the tracker's script attributes, automatic pageviews and beforeSend hook.
export const umamiFixture = `{
   const { domains, websiteId, excludeSearch, excludeHash, fetchCredentials } = document.currentScript.dataset;
   const endpoint = new URL("/api/send", document.currentScript.src);
   function clean(value) {
      if (!value) return "";
      const url = new URL(value, location.href);
      if (excludeSearch === "true") url.search = "";
      if (excludeHash === "true") url.hash = "";
      return url.href;
   }
   let trackedUrl = clean(location.href);
   let referrer = clean(document.referrer);
   async function send(type, fields) {
      if (location.hostname !== domains) return;
      const payload = await window.umamiConfig.beforeSend(type, {
         website: websiteId, hostname: location.hostname, url: trackedUrl, title: document.title, referrer,
         ...fields,
      });
      if (!payload) return;
      await fetch(endpoint, {
         method: "POST",
         credentials: fetchCredentials ?? "omit",
         headers: { "content-type": "application/json", "x-umami-website-id": websiteId, "x-umami-hostname": domains },
         body: JSON.stringify({ type, payload }),
      });
   }
   window.umami = {
      track: (event, data) => send("event", typeof event === "string" ? { name: event, data } : event),
      identify: (id) => send("identify", { id }),
   };
   function trackNavigation() {
      const url = clean(location.href);
      if (url === trackedUrl) return;
      referrer = trackedUrl;
      trackedUrl = url;
      void window.umami.track();
   }
   for (const method of ["pushState", "replaceState"]) {
      const original = history[method];
      history[method] = function (...args) {
         original.apply(this, args);
         trackNavigation();
      };
   }
   window.addEventListener("popstate", trackNavigation);
   void window.umami.track();
}`;
