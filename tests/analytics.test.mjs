import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const source = readFileSync(new URL("../libs/consent/analytics.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { getAnalyticsWebsiteId, getPageview, STOCKFOLIO_ORIGIN } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

const websiteId = "a0c3b9df-3bcf-4d10-94cc-ef5ac0975867";

test("analytics requires its production origin, exact flag and a dedicated website ID", () => {
   assert.equal(getAnalyticsWebsiteId(STOCKFOLIO_ORIGIN, "production", "true", websiteId), websiteId);
   for (const [origin, mode, flag, id] of [
      [STOCKFOLIO_ORIGIN, "production", undefined, websiteId],
      [STOCKFOLIO_ORIGIN, "production", "false", websiteId],
      [STOCKFOLIO_ORIGIN, "production", "TRUE", websiteId],
      [STOCKFOLIO_ORIGIN, "production", "true", undefined],
      [STOCKFOLIO_ORIGIN, "production", "true", "invalid"],
      [STOCKFOLIO_ORIGIN, "development", "true", websiteId],
      ["http://stockfolio.ewg-online.de", "production", "true", websiteId],
      ["https://stockfolio-preview.vercel.app", "production", "true", websiteId],
   ]) {
      assert.equal(getAnalyticsWebsiteId(origin, mode, flag, id), undefined);
   }
});

test("the collector only receives a constant host and approved, neutralized page paths", () => {
   for (const [url, path] of [
      [`${STOCKFOLIO_ORIGIN}/details/AAPL?name=Private#notes`, "/details"],
      ["/details/CPH%3AJYSK?name=Private", "/details"],
      ["/dashboard?portfolio=Private#positions", "/dashboard"],
      ["/?account=Private", "/"],
   ]) {
      assert.deepEqual(getPageview("event", {
         url, title: "Private portfolio", referrer: "/account?email=private", id: "account-123", website: "foreign",
         screen: "123x456", additionalField: "private",
      }, websiteId), { website: websiteId, hostname: "stockfolio.ewg-online.de", url: path });
   }
});

test("unknown paths, external URLs and tracking types other than pageviews are dropped", () => {
   for (const url of [
      "/account", "/auth/login", "/api/watchlists", "/details/aapl/secret", "/portfolios/1", "/unknown",
      "//other.example/dashboard", "https://stockfolio.ewg-online.de.other.example/details/aapl", "http://[bad-url",
   ]) {
      assert.equal(getPageview("event", { url }, websiteId), null);
   }
   for (const type of ["identify", "performance", "error", "replay"]) {
      assert.equal(getPageview(type, { url: "/" }, websiteId), null);
   }
   assert.equal(getPageview("event", { url: "/", name: "click" }, websiteId), null);
   assert.equal(getPageview("event", { url: "/", data: { shares: 12 } }, websiteId), null);
});
