import { defineConfig } from "@playwright/test";
import { server, production, websiteId, authSecret } from "./tests/browser/settings.mjs";

export default defineConfig({
   testDir: "./tests/browser",
   workers: 2,
   use: {
      channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL,
      serviceWorkers: "block",
      trace: "retain-on-failure",
   },
   webServer: {
      command: `npm run build && npm start -- --hostname 127.0.0.1 --port ${new URL(server).port}`,
      url: `${server}/privacy`,
      timeout: 240_000,
      env: {
         NEXT_TELEMETRY_DISABLED: "1",
         NEXTAUTH_SECRET: authSecret,
         NEXTAUTH_URL: production,
         MONGO_URL: "mongodb://127.0.0.1:1/?serverSelectionTimeoutMS=250",
         DATABASE: "stockfolio_browser_fixture",
         ALPHA_VANTAGE_KEY: "fixture",
         GOOGLE_CLIENT_ID: "fixture",
         GOOGLE_CLIENT_SECRET: "fixture",
         GITHUB_ID: "fixture",
         GITHUB_SECRET: "fixture",
         NEXT_PUBLIC_UMAMI_ENABLED: "true",
         NEXT_PUBLIC_UMAMI_WEBSITE_ID: websiteId,
      },
   },
});
