import { readFile } from "node:fs/promises";
import { expect, test as base } from "@playwright/test";
import { decode, encode } from "next-auth/jwt";
import { authSecret, preview, production, server, umami, websiteId } from "./settings.mjs";
import { umamiFixture } from "./umamiFixture.mjs";

const consentCookie = "stockfolio_consent";
const sessionCookie = "__Secure-next-auth.session-token";
const cors = {
   "access-control-allow-origin": "*",
   "access-control-allow-methods": "POST, OPTIONS",
   "access-control-allow-headers": "content-type, x-umami-website-id, x-umami-hostname, x-umami-cache",
};
const fixtureAccount = { id: "fixture-account-id", name: "Fixture Account", email: "fixture@example.test" };
const sessionToken = await encode({
   secret: authSecret,
   token: fixtureAccount,
});

const test = base.extend({
   site: async ({ context }, provide) => {
      const scripts = [];
      const hits = [];
      const violations = [];
      const outboundAuth = [];
      const tracker = process.env.PLAYWRIGHT_UMAMI_FIXTURE
         ? await readFile(process.env.PLAYWRIGHT_UMAMI_FIXTURE, "utf8")
         : umamiFixture;

      await context.exposeBinding("recordPolicyViolation", (_, directive) => violations.push(directive));
      await context.addInitScript(() => {
         Object.defineProperty(navigator, "webdriver", { get: () => false });
         document.addEventListener("securitypolicyviolation", (event) => window.recordPolicyViolation(event.violatedDirective));
      });

      await context.route("**/*", async (route) => {
         const request = route.request();
         const url = new URL(request.url());

         if (url.origin === umami && url.pathname === "/script.js") {
            scripts.push(await request.allHeaders());
            return route.fulfill({ contentType: "application/javascript", body: tracker });
         }
         if (url.origin === umami && url.pathname === "/api/send") {
            if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
            hits.push({ body: request.postDataJSON(), headers: await request.allHeaders() });
            return route.fulfill({ json: {}, headers: cors });
         }
         if (url.origin === "https://github.com" && url.pathname === "/login/oauth/authorize") {
            outboundAuth.push(url);
            return route.fulfill({ contentType: "text/plain", body: "GitHub authorization fixture" });
         }
         if (url.origin === "https://accounts.google.com" && url.pathname === "/o/oauth2/v2/auth") {
            outboundAuth.push(url);
            return route.fulfill({ contentType: "text/plain", body: "Google authorization fixture" });
         }
         if (url.origin !== production && url.origin !== preview) return route.abort();

         if (url.pathname === "/api/auth/callback/credentials" && request.method() === "POST") {
            expect(new URLSearchParams(request.postData()).get("email")).toBe("fixture@example.test");
            return route.fulfill({
               json: { url: `${production}/dashboard` },
               headers: { "set-cookie": `${sessionCookie}=${sessionToken}; Path=/; HttpOnly; Secure; SameSite=Lax` },
            });
         }
         // Mock Google discovery's resulting redirect. GitHub initiation uses the real NextAuth route.
         if (url.pathname === "/api/auth/signin/google" && request.method() === "POST") {
            return route.fulfill({ json: { url: "https://accounts.google.com/o/oauth2/v2/auth" } });
         }
         if (["/api/portfolios", "/api/watchlists"].includes(url.pathname)) {
            return route.fulfill({ json: url.pathname.endsWith("portfolios") ? [] : null });
         }
         if (url.pathname === "/api/account") return route.fulfill({ json: { name: "Fixture Account" } });
         if (url.pathname.startsWith("/api/companies/") || url.pathname === "/api/fundamentals") {
            return route.fulfill({ status: 404, json: {} });
         }

         // Point the simulated HTTPS origins at the actual production build, without DNS or a production request.
         const upstream = new URL(url.pathname + url.search, server);
         if (url.pathname === "/_next/image" && url.searchParams.get("url")?.startsWith("https://flagcdn.com/")) {
            upstream.searchParams.set("url", "/images/globe.png");
         }
         const response = await route.fetch({ url: upstream.href, maxRedirects: 0 });
         const location = response.headers().location;
         const sameAppRedirect = location?.startsWith(`${server}/`);
         return route.fulfill(sameAppRedirect ? {
            response, headers: { ...response.headers(), location: url.origin + location.slice(server.length) },
         } : { response });
      });
      try {
         await provide({ scripts, hits, violations, outboundAuth });
      } finally {
         // Keep interception active until every tab has stopped making requests.
         await Promise.all(context.pages().map((page) => page.close()));
         await context.unrouteAll({ behavior: "ignoreErrors" });
      }
   },
});

const banner = (page) => page.locator("#cc-main .cm");
const preferences = (page) => page.locator("#cc-main .pm");
const acceptAll = (dialog) => dialog.getByRole("button", { name: "Accept all", exact: true });
const necessaryOnly = (dialog) => dialog.getByRole("button", { name: "Necessary only", exact: true });
const privacySettings = (page) => page.getByRole("button", { name: "Privacy settings", exact: true });

async function readConsent(context) {
   const cookie = (await context.cookies(production)).find(({ name }) => name === consentCookie);
   return cookie && JSON.parse(decodeURIComponent(cookie.value));
}

async function saveConsent(context, choice) {
   await context.addCookies([{
      name: consentCookie, value: encodeURIComponent(JSON.stringify(choice)), url: production,
      expires: Math.floor(choice.expirationTime / 1000), secure: true, sameSite: "Lax",
   }]);
}

async function signInFixture(context, token = sessionToken) {
   await context.addCookies([{ name: sessionCookie, value: token, url: production, secure: true, httpOnly: true }]);
}

test("first visit provides equal choices within a mobile viewport and stores nothing before a choice", async ({ page, context, site }) => {
   await page.setViewportSize({ width: 375, height: 660 });
   const response = await page.goto(`${production}/privacy`);
   await expect(banner(page)).toBeVisible();
   await expect(acceptAll(banner(page))).toBeInViewport();
   await expect(necessaryOnly(banner(page))).toBeInViewport();
   const background = await acceptAll(banner(page)).evaluate((button) => getComputedStyle(button).backgroundColor);
   await expect(necessaryOnly(banner(page))).toHaveCSS("background-color", background);
   expect(await readConsent(context)).toBeUndefined();
   expect(site.scripts).toEqual([]);
   expect(site.hits).toEqual([]);
   expect(response.headers()["referrer-policy"]).toBe("no-referrer");
   expect(site.violations).toEqual([]);
});

test("the privacy policy and legal notice show the same operator contact details", async ({ page, site }) => {
   await page.goto(`${production}/legal-notice`);
   const address = (await page.locator("main address").innerText()).split("\n").map((line) => line.trim()).filter(Boolean);
   const emailLabel = page.locator("main dt").filter({ hasText: /^Email$/ });
   const email = await emailLabel.locator("xpath=following-sibling::dd[1]").innerText();
   expect(address).toHaveLength(4);
   expect(email).toBeTruthy();

   await page.goto(`${production}/privacy`);
   const controller = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Who is responsible for your data" }) });
   for (const value of [...address, email]) {
      await expect(controller).toContainText(value);
   }
   if (email.startsWith("[")) {
      await expect(controller.getByRole("link", { name: email })).toHaveCount(0);
   } else {
      await expect(controller.getByRole("link", { name: email })).toHaveAttribute("href", `mailto:${email}`);
   }
   expect(site.hits).toHaveLength(0);
});

test("individual settings, saved refusal and later opt-in persist across document loads", async ({ page, context, site }) => {
   await page.goto(`${production}/`);
   await banner(page).getByRole("button", { name: "Customize settings" }).click();
   const analytics = preferences(page).getByRole("checkbox", { name: "Analytics" });
   await expect(analytics).not.toBeChecked();
   await preferences(page).getByRole("button", { name: "Save settings" }).click();
   await expect.poll(() => readConsent(context)).toMatchObject({ consentId: "consent", categories: ["necessary"] });
   await page.reload();
   await expect(banner(page)).toBeHidden();
   expect(site.scripts).toHaveLength(0);

   await privacySettings(page).click();
   await analytics.check();
   await preferences(page).getByRole("button", { name: "Save settings" }).click();
   await expect.poll(() => site.hits.length).toBe(1);
   expect(site.hits[0].body).toEqual({ type: "event", payload: { website: websiteId, hostname: new URL(production).hostname, url: "/" } });
   await page.reload();
   await expect.poll(() => site.hits.length).toBe(2);
   await expect(banner(page)).toBeHidden();
   expect(site.scripts).toHaveLength(2);
   expect(site.violations).toEqual([]);
});

for (const categories of [["necessary"], ["necessary", "analytics"]]) {
   test(`legacy ${categories.join(" + ")} choice keeps its timestamps and expiry when migrated`, async ({ page, context, site }) => {
      const then = Date.now() - 3_600_000;
      const choice = {
         categories, revision: 1, consentId: "123e4567-e89b-42d3-a456-426614174000",
         consentTimestamp: new Date(then - 60_000).toISOString(), lastConsentTimestamp: new Date(then).toISOString(),
         languageCode: "en", services: { necessary: [], analytics: [] }, expirationTime: then + 182 * 86_400_000,
      };
      await saveConsent(context, choice);
      await page.goto(`${production}/privacy`);
      await expect.poll(() => readConsent(context)).toEqual({ ...choice, consentId: "consent" });
      await expect(banner(page)).toBeHidden();
      const cookie = (await context.cookies(production)).find(({ name }) => name === consentCookie);
      expect(cookie).toMatchObject({ expires: Math.floor(choice.expirationTime / 1000), secure: true, sameSite: "Lax", path: "/" });
      await expect.poll(() => site.hits.length).toBe(categories.length - 1);
   });
}

test("a stored choice from a disabled build requires new opt-in and preview stays off", async ({ context, page, site }) => {
   const now = new Date().toISOString();
   await saveConsent(context, {
      categories: ["necessary", "analytics"], revision: 0, consentId: "consent",
      consentTimestamp: now, lastConsentTimestamp: now, expirationTime: Date.now() + 86_400_000,
   });
   await page.goto(`${production}/privacy`);
   await expect(banner(page)).toBeVisible();
   expect(site.scripts).toHaveLength(0);
   await necessaryOnly(banner(page)).click();
   await expect.poll(() => readConsent(context)).toMatchObject({ revision: 1, categories: ["necessary"] });

   await page.goto(`${preview}/privacy`);
   await expect(banner(page)).toContainText("Optional analytics is currently disabled");
   await acceptAll(banner(page)).click();
   await expect(banner(page)).toBeHidden();
   expect(site.scripts).toHaveLength(0);
   expect(site.hits).toHaveLength(0);
});

test("revocation reloads the document, blocks other tabs and preserves the login cookie", async ({ page, context, site }) => {
   await signInFixture(context);
   await page.goto(`${production}/privacy`);
   await acceptAll(banner(page)).click();
   await expect.poll(() => site.hits.length).toBe(1);
   const accepted = await readConsent(context);

   const other = await context.newPage();
   await other.goto(`${production}/privacy`);
   await expect.poll(() => site.hits.length).toBe(2);
   await privacySettings(page).click();
   await Promise.all([page.waitForEvent("load"), necessaryOnly(preferences(page)).click()]);
   await expect(privacySettings(page)).toBeVisible();
   expect(await page.evaluate(() => Boolean(window.umami))).toBe(false);
   await other.evaluate(() => window.umami.track());
   expect(site.scripts).toHaveLength(2);
   expect(site.hits).toHaveLength(2);
   const revoked = await readConsent(context);
   expect(revoked).toMatchObject({ consentId: "consent", revision: 1, categories: ["necessary"], consentTimestamp: accepted.consentTimestamp });
   expect(Date.parse(revoked.lastConsentTimestamp)).toBeGreaterThan(Date.parse(accepted.lastConsentTimestamp));
   expect((await context.cookies(production)).find(({ name }) => name === sessionCookie)).toMatchObject({ httpOnly: true, secure: true });
});

test("refreshing a legacy session drops the image URL from both the response and renewed JWT", async ({ page, context, site }) => {
   const legacyToken = await encode({
      secret: authSecret,
      token: { ...fixtureAccount, picture: "https://example.test/avatar" },
   });
   await signInFixture(context, legacyToken);

   const response = await page.goto(`${production}/api/auth/session`);
   expect(response.status()).toBe(200);
   expect((await response.json()).user).toEqual(fixtureAccount);
   const renewed = (await context.cookies(production)).find(({ name }) => name === sessionCookie);
   expect(renewed.value).not.toBe(legacyToken);
   const token = await decode({ secret: authSecret, token: renewed.value });
   expect(token).toMatchObject(fixtureAccount);
   expect(token).not.toHaveProperty("picture");
   expect(site.hits).toHaveLength(0);
});

test("only clean pageviews are sent on detail views and Next.js client navigation", async ({ page, context, site }) => {
   await signInFixture(context);
   await page.goto(`${production}/details/AAPL?name=Private+Portfolio#secret`, { referer: `${production}/account?owner=fixture-account-id` });
   await page.evaluate(() => { document.title = "Private AAPL financial data"; });
   await acceptAll(banner(page)).click();
   await expect.poll(() => site.hits.length).toBe(1);
   const expected = (url) => ({ type: "event", payload: { website: websiteId, hostname: new URL(production).hostname, url } });
   expect(site.hits[0].body).toEqual(expected("/details"));
   expect(site.hits[0].headers.referer).toBeUndefined();
   expect(site.hits[0].headers.cookie).toBeUndefined();
   expect(site.scripts[0].referer).toBeUndefined();
   await page.evaluate(async () => {
      await window.umami.track("private event", { ticker: "AAPL", shares: 12 });
      await window.umami.identify("fixture-account-id");
      await window.umami.track({ url: "/account?owner=fixture-account-id" });
   });
   expect(site.hits).toHaveLength(1);
   await page.getByRole("link", { name: "Privacy Policy", exact: true }).click();
   await expect(page).toHaveURL(`${production}/privacy`);
   await expect.poll(() => site.hits.map(({ body }) => body)).toEqual([expected("/details"), expected("/privacy")]);
   expect(site.scripts).toHaveLength(1);
   expect(site.violations).toEqual([]);
});

test("nonce CSP blocks untrusted inline script and preserves hydration, sign-in and optimized images", async ({ page, context, site }) => {
   await page.goto(`${production}/exchanges`);
   await expect(page).toHaveURL(`${production}/auth/login`);
   const response = await page.goto(`${production}/auth/login`);
   const csp = response.headers()["content-security-policy"];
   expect(csp).toMatch(/'nonce-[^']+'/);
   const nonce = csp.match(/'nonce-([^']+)'/)[1];
   const scriptDirective = csp.split(";").map((rule) => rule.trim()).find((rule) => rule.startsWith("script-src "));
   expect(scriptDirective).not.toContain("unsafe-inline");
   expect(await page.locator("script:not([src])").first().evaluate((script) => script.nonce)).toBe(nonce);
   const reloaded = await page.reload();
   expect(reloaded.headers()["content-security-policy"]).not.toContain(nonce);
   await necessaryOnly(banner(page)).click();
   await page.getByLabel("Email Address").fill("fixture@example.test");
   await page.getByLabel("Password", { exact: true }).fill("browser-test-only");
   await page.getByRole("button", { name: "Log In", exact: true }).click();
   await expect(page).toHaveURL(`${production}/dashboard`);
   expect((await context.cookies(production)).some(({ name }) => name === sessionCookie)).toBe(true);
   expect(site.scripts).toHaveLength(0);
   expect(site.violations).toEqual([]);

   const optimized = page.waitForResponse((response) => response.url().includes("/_next/image?") && response.ok());
   await page.goto(`${production}/exchanges`);
   expect((await optimized).headers()["content-type"]).toMatch(/^image\//);
   await expect(privacySettings(page)).toBeVisible();
   expect(site.violations).toEqual([]);

   await page.evaluate(() => {
      const script = document.createElement("script");
      script.textContent = "window.untrustedScriptRan = true";
      document.head.append(script);
   });
   await expect.poll(() => site.violations).toContain("script-src-elem");
   expect(await page.evaluate(() => window.untrustedScriptRan)).toBeUndefined();
});

for (const provider of ["GitHub", "Google"]) {
   test(`the ${provider} OAuth button reaches its provider under CSP`, async ({ page, site }) => {
      await page.goto(`${production}/auth/login`);
      await necessaryOnly(banner(page)).click();
      await page.getByRole("button", { name: provider }).click();
      await expect.poll(() => site.outboundAuth.length).toBe(1);
      const destination = site.outboundAuth[0];
      if (provider === "GitHub") {
         expect(destination.origin).toBe("https://github.com");
         expect(destination.searchParams.get("redirect_uri")).toBe(`${production}/api/auth/callback/github`);
         expect(destination.searchParams.get("state")).toBeTruthy();
      } else {
         expect(destination.origin).toBe("https://accounts.google.com");
      }
      expect(site.violations).toEqual([]);
      expect(site.scripts).toHaveLength(0);
   });
}
