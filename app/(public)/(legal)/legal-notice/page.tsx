import type { Metadata } from "next";
import { operatorDetails } from "../operatorDetails";

export const metadata: Metadata = {
  title: "Legal Notice | Stockfolio",
};

export default function LegalNoticePage() {
  return (
    <>
      <header>
        <h1>Legal Notice</h1>
        <p>Provider information under Section 5 of the German Digital Services Act (DDG).</p>
      </header>

      <section>
        <h2>Service provider</h2>
        <address className="not-italic">
          <strong className="font-semibold text-white">{operatorDetails.name}</strong>
          <br />
          {operatorDetails.street}
          <br />
          {operatorDetails.locality}
          <br />
          {operatorDetails.country}
        </address>
      </section>

      <section>
        <h2>Contact</h2>
        <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[max-content_1fr] [&_dt]:font-medium">
          <dt>Email</dt>
          <dd>{operatorDetails.email}</dd>
          <dt>Phone</dt>
          <dd>{operatorDetails.phone}</dd>
        </dl>
      </section>

      <section>
        <h2>Business details, where applicable</h2>
        <dl className="space-y-3 [&_dt]:font-medium">
          <div>
            <dt>Legal form and authorised representative</dt>
            <dd>[Legal form and representative’s full name]</dd>
          </div>
          <div>
            <dt>Register and registration number</dt>
            <dd>[Register name, registering court and registration number]</dd>
          </div>
          <div>
            <dt>Business tax identifiers</dt>
            <dd>[VAT identification number and business identification number, where assigned]</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
