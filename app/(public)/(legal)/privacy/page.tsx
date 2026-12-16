import type { Metadata } from "next";
import { operatorDetails } from "../operatorDetails";

export const metadata: Metadata = {
  title: "Privacy Policy | Stockfolio",
};

export default function PrivacyPage() {
  const { name, street, locality, country, email } = operatorDetails;
  const contactEmail = email.startsWith("[")
    ? email
    : <a className="underline" href={`mailto:${email}`}>{email}</a>;

  return (
    <>
      <header>
        <h1>Privacy Policy</h1>
        <p>This policy explains how we handle personal data when you visit or use Stockfolio.</p>
      </header>

      <section>
        <h2>Who is responsible for your data</h2>
        <p>
          The controller for Stockfolio is {name}, {street}, {locality}, {country}.
          For privacy questions and requests, email {contactEmail}.
        </p>
      </section>

      <section>
        <h2>Hosting and technical logs</h2>
        <p>
          Vercel hosts Stockfolio. Our Vercel Functions run in the Washington, D.C. region in the United States
          (<code>iad1</code>). Vercel receives technical request data such as your IP address and browser headers.
          Functions also process the account, watchlist or portfolio data needed to handle your request.
        </p>
        <p>
          Stockfolio logs unexpected errors using a fixed operation name and selected error categories or codes.
          Vercel keeps separate platform logs that can include the actual request path, time, response status and
          request ID. A stock detail path can contain a ticker symbol. We use technical logs to diagnose problems,
          maintain availability and prevent misuse. The legal basis is our legitimate interest under Article 6(1)(f)
          of the General Data Protection Regulation (GDPR). On our Hobby plan, Vercel documents a one-hour
          retention period for <a className="underline" href="https://vercel.com/docs/logs/runtime">Runtime Logs</a>.
        </p>
      </section>

      <section>
        <h2>Accounts and sign-in</h2>
        <p>
          If you register by email, we need your name, email address and password to create your account. We store
          a password hash, your account details, an internal account identifier and account timestamps. A signed-in
          account is required to save watchlists and use the portfolio features.
        </p>
        <p>
          You can also sign in through Google or GitHub using OAuth. The provider authenticates you on its own
          site and sends us identity data such as your provider account identifier, name and email address. We
          use your name and email address to create or match your Stockfolio account and sign you in. The provider
          handles your interaction with its sign-in service under its own privacy notice. See the{" "}
          <a className="underline" href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a> and the{" "}
          <a className="underline" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub Privacy Statement
          </a>.
        </p>
        <p>
          We process the data needed to provide your account and chosen sign-in method under Article 6(1)(b) GDPR.
          If an OAuth provider supplies a profile picture URL, Stockfolio discards it when creating new accounts
          and issuing or renewing sessions. Previously issued tokens can contain the URL until renewal or expiry.
          We removed previously stored profile picture URLs from the live account database on 16 December 2026.
        </p>
      </section>

      <section>
        <h2>Watchlists and analysis</h2>
        <p>
          We save the watchlists, portfolios and settings you add to your account, including selected securities,
          ownership flags, target prices, return targets and notes. Stockfolio also stores market data and financial
          figures associated with your saved securities. We use this data to keep your lists available, refresh market
          data and show the calculations you request under Article 6(1)(b) GDPR. You choose which securities and
          optional details to save.
        </p>
      </section>

      <section>
        <h2>Application database</h2>
        <p>
          We store account, watchlist and portfolio data in MongoDB Atlas (M0 Free) on AWS in Frankfurt am Main,
          Germany (<code>eu-central-1</code>). The Vercel Functions in the United States access that database to serve
          your requests. Automatic Atlas backups are unconfigured.
        </p>
      </section>

      <section>
        <h2>Market data, flag images and external links</h2>
        <p>
          Our servers use Alpha Vantage for company fundamentals and economic series, Stock Analysis for stock
          quotes and related figures, Finviz for growth forecasts for supported US listings and the European Central
          Bank for exchange rates. These providers receive server requests with lookup parameters such as ticker
          symbols, exchange identifiers, data series or date ranges. We use the results to provide the watchlists
          and analysis you request under Article 6(1)(b) GDPR.
        </p>
        <p>
          Stockfolio&apos;s image optimizer fetches country flags from FlagCDN. FlagCDN receives the requested
          country code and technical information about the server request. We use the flags to help you identify
          market and listing information under our legitimate interest in a clear interface (Article 6(1)(f) GDPR).
          When you follow an external link, the destination handles your visit under its own privacy policy.
          For example, a Yahoo Finance chart link includes the selected ticker in its destination address.
        </p>
      </section>

      <section>
        <h2>Essential cookies and browser storage</h2>
        <p>
          NextAuth uses <code>__Secure-next-auth.session-token</code> to keep you signed in for up to 30 days after
          issue or renewal. It holds an encrypted session token. <code>__Secure-next-auth.callback-url</code>
          remembers where to return after sign-in, and <code>__Host-next-auth.csrf-token</code> protects authentication
          requests. Both last for the browser session. For OAuth, <code>__Secure-next-auth.state</code> verifies the
          sign-in flow, and Google sign-in also uses <code>__Secure-next-auth.pkce.code_verifier</code>. These
          temporary cookies expire after 15 minutes at most. The prefixes shown apply on HTTPS.
        </p>
        <p>
          NextAuth uses the <code>nextauth.message</code> entry in your browser&apos;s local storage to synchronize
          session changes between tabs. It stores a session event, its trigger and a timestamp. Later messages
          replace it, and clearing site data removes it.
        </p>
        <p>
          After you choose your privacy settings, we store them on this site in the <code>stockfolio_consent</code>
          cookie for up to 182 days. It stores the chosen categories, the consent revision, decision timestamps and
          technical metadata such as language and expiry. Its <code>consentId</code> is the constant value{" "}
          <code>consent</code> for everyone. The cookie lets us apply and document your choice.
        </p>
        <p>
          We use essential browser storage to provide the sign-in and privacy settings you request under Section
          25(2), no. 2 of Germany&apos;s Telecommunications and Digital Services Data Protection Act (TDDDG).
          We process personal data for sign-in under Article 6(1)(b) GDPR. Where we need to demonstrate consent,
          the basis is Article 6(1)(c) in conjunction with Article 7(1) GDPR.
        </p>
      </section>

      <section>
        <h2>Optional Umami web analytics</h2>
        <p>
          When optional analytics is available on <strong>stockfolio.ewg-online.de</strong>, Stockfolio loads
          Umami from <strong>umami.ewg-online.de</strong> only after you opt in. We use these page-view statistics to
          understand how the site is used and improve it. Analytics is voluntary. The legal basis is your consent
          under Article 6(1)(a) GDPR and, where we access information on your device or store information on it,
          Section 25(1) TDDDG.
        </p>
        <p>
          You can withdraw consent at any time using <strong>Privacy settings</strong> in the footer. This stops
          future tracking, including in other open Stockfolio tabs. You can continue to use Stockfolio with
          necessary settings only. Withdrawal leaves the lawfulness of processing before withdrawal unaffected.
        </p>
        <p>
          For an approved page view, the analytics payload contains the Stockfolio website ID, hostname and a
          general page path. Every stock detail page is recorded as <code>/details</code>. Stockfolio keeps ticker
          symbols, portfolio names, account IDs, individual financial data, page titles, query strings, fragments
          and referrers out of the analytics payload. Stockfolio directs the browser to omit referrer headers.
          The integration measures page views without analytics cookies.
        </p>
        <p>
          Requests for the script and page-view collection also convey your IP address and technical HTTP metadata,
          such as the browser&apos;s user-agent header. From these, Umami can derive browser, operating system,
          device type and approximate location, such as country, region or city where available. On the server it
          records the time of the event and generates pseudonymous session and visit identifiers. The session
          identifier is derived from the website ID, IP address and user-agent information using a daily rotating
          salt. Later requests can include a temporary Umami cache token in a request header to group page views.
          Raw IP addresses are used for processing requests and are kept out of the stored Umami statistics.
        </p>
        <p>
          Netlify, Inc. hosts the Umami tracker and receives the analytics requests. The Netlify Functions that
          process those requests run in Ohio, United States (<code>cmh</code>). Databricks, Inc. provides the Neon
          database used to store the statistics in Frankfurt am Main, Germany. Providers and subprocessors may
          process operational data in other locations, for example for content delivery, infrastructure monitoring
          or support. Databricks lists Grafana Labs in the United States for Neon infrastructure monitoring.
        </p>
        <p>
          If analytics is enabled, we will perform a full reset of Stockfolio&apos;s Umami statistics every 23 calendar
          months, starting from the first collection and then from each completed reset. We will retain the statistics
          for no more than 24 months, including recovery history. After a reset, erased data can remain recoverable
          in Neon&apos;s database history for up to six hours. Netlify documents at least 24 hours of retention for its
          separate <a className="underline" href="https://docs.netlify.com/build/functions/logs/">Function Logs</a>.
          Retention can be longer depending on the plan.
        </p>
      </section>

      <section>
        <h2>International data transfers</h2>
        <p>
          The Vercel Functions process Stockfolio requests in the United States. The safeguards and the
          applicability of Vercel&apos;s data processing agreement to this Hobby deployment remain to be confirmed.
          For MongoDB Atlas, the data processing agreement is part of the Cloud Terms of Service. MongoDB&apos;s
          certification under the EU–U.S. Data Privacy Framework (DPF) covers eligible US transfers.
        </p>
        <p>
          When optional analytics is used, transfers to Netlify in the United States rely on the European
          Commission&apos;s DPF adequacy decision for covered data. Databricks, Inc. and Neon, LLC are also covered
          by DPF certification for eligible US transfers. The providers&apos; data processing terms provide for
          EU Standard Contractual Clauses where applicable to transfers outside DPF coverage. You can request
          more information or a copy of relevant safeguards at {contactEmail}.
        </p>
      </section>

      <section>
        <h2>How long we keep your data</h2>
        <p>
          We keep account details, watchlists, portfolios and their linked company records while your account
          is active. Select <strong>Delete Account</strong> in your account settings to remove those records from
          the live database. The browser storage and analytics sections above explain their separate retention periods.
        </p>
        <p>
          If you email us, we use your contact details and message to handle your enquiry under Article 6(1)(b)
          GDPR for account-related requests or Article 6(1)(f) GDPR for our legitimate interest in responding
          to other messages. We keep correspondence while we handle the request and longer where necessary to meet
          legal obligations or resolve a dispute.
        </p>
      </section>

      <section>
        <h2>Your privacy rights</h2>
        <p>
          Under the GDPR, you can request access to your personal data, correction of inaccurate data, erasure
          or restriction of processing. Where the legal conditions are met, you can receive certain data in a
          portable format or ask for it to be transferred. You can withdraw consent at any time.
        </p>
        <p>
          <strong>Right to object.</strong> When we process your data based on legitimate interests, you
          can object on grounds relating to your particular situation under Article 21 GDPR.
        </p>
        <p>
          To exercise your rights, email {contactEmail}.
          You can lodge a complaint with a data protection authority, including the authority where you normally
          live, where you work or where the alleged infringement took place. The European Data Protection Board
          lists the <a className="underline" href="https://www.edpb.europa.eu/about-edpb/our-members_en">national authorities</a>.
        </p>
      </section>
    </>
  );
}
