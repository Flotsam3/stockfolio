import type { Metadata } from "next";
import { operatorDetails } from "../operatorDetails";

export const metadata: Metadata = {
  title: "Privacy Policy | Stockfolio",
};

export default function PrivacyPage() {
  return (
    <>
      <header>
        <h1>Privacy Policy</h1>
        <p>This policy explains how we handle personal data when you visit or use Stockfolio.</p>
      </header>

      <section>
        <h2>Who is responsible for your data</h2>
        <p>
          The data controller is {operatorDetails.name}, {operatorDetails.street}, {operatorDetails.locality}, {operatorDetails.country}.
          For privacy questions and requests, email {operatorDetails.email}.
        </p>
      </section>

      <section>
        <h2>Website visits and technical logs</h2>
        <p>
          When you visit Stockfolio, our hosting service receives technical information such as your IP address,
          the requested page, the time of the request and browser information.
        </p>
        <p>
          Request and error logs help us diagnose problems, keep the site available and prevent misuse. We rely
          on these legitimate interests under Article 6(1)(f) of the General Data Protection Regulation (GDPR).
        </p>
      </section>

      <section>
        <h2>Accounts and sign-in</h2>
        <p>
          If you register by email, we need your name, email address and a password to create your account.
          We store a hash of the password along with your account details, an account identifier and account
          timestamps. An account gives you access to your saved watchlists and other signed-in features.
        </p>
        <p>
          If you choose Google or GitHub to sign in, the selected provider sends us profile information
          such as your name and email address. We use it to create or match your Stockfolio account and sign
          you in. The provider handles authentication on its own site under its own privacy policy.
        </p>
        <p>
          We process the data needed to provide your account and chosen sign-in method under Article 6(1)(b)
          GDPR. If the provider supplies a profile picture URL, Stockfolio may also retain it in your account
          and session. [Purpose and legal basis for retaining the optional profile picture URL.]
        </p>
      </section>

      <section>
        <h2>Watchlists and analysis</h2>
        <p>
          We save the watchlists and settings you add to your account, including selected securities,
          ownership flags, target prices, return targets and notes you enter. We use this information
          to keep your lists available, refresh market data and show the calculations you request.
          The legal basis is Article 6(1)(b) GDPR. You choose which entries and optional details to save.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          Stockfolio uses cookies to keep you signed in, remember where to return after sign-in and verify
          authentication requests. The session cookie expires 30 days after it is issued or renewed.
          The other sign-in cookies last for the browser session or expire after 15 minutes, depending on their purpose.
        </p>
        <p>
          These cookies support the account functions you request under Section 25(2), no. 2 of Germany’s
          Telecommunications and Digital Services Data Protection Act (TDDDG). The account data processed
          through them follows the legal bases described above.
        </p>
      </section>

      <section>
        <h2>Service providers and external links</h2>
        <p>
          Vercel hosts Stockfolio. Account and watchlist records are stored in a MongoDB database hosted
          by [Database hosting provider and region]. Our servers use market data services such as Alpha
          Vantage, Stock Analysis, Finviz and the European Central Bank. Lookups use parameters such as
          ticker symbols, exchange identifiers and currency codes.
        </p>
        <p>When you follow a link to another website, that website handles your visit under its own privacy policy.</p>
      </section>

      <section>
        <h2>International data transfers</h2>
        <p>
          Our hosting, database and sign-in providers may process personal data outside the European Economic
          Area. The relevant locations and transfer arrangements are [Destination countries and applicable
          adequacy decisions or safeguards]. You can contact us for more information or a copy of the relevant
          safeguards.
        </p>
      </section>

      <section>
        <h2>How long we keep your data</h2>
        <p>
          We keep account details and saved watchlists while your account is active. To remove them from the live
          database, select <strong>Delete Account</strong> in your account settings. Backup copies, where used,
          are kept for [Backup retention period].
        </p>
        <p>We keep technical logs for [Log retention period].</p>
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
          Under the GDPR, you can ask for access to your personal data and request that we correct, erase
          or restrict its use. You can also ask to receive or transfer certain data in a portable format
          where the legal conditions are met.
        </p>
        <p>
          <strong>Right to object.</strong> When we process your data based on legitimate interests, you
          can object on grounds relating to your particular situation under Article 21 GDPR.
        </p>
        <p>
          To exercise these rights, email {operatorDetails.email}. You can also complain to a data protection
          authority, including the authority where you normally live, where you work or where the alleged
          infringement took place.
        </p>
      </section>
    </>
  );
}
