import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { legalNotice, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Terms & Conditions",
  "The terms that apply when you use the TravelVias website or ask us for satellite radio assistance.",
  "/terms",
);

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms that apply when you use this website or ask us for assistance."
      updated="January 1, 2027"
      sections={[
        {
          id: "our-service",
          title: "Our service",
          body: (
            <p>
              {legalNotice} TravelVias provides independent satellite radio assistance by
              phone and in response to written requests. This website is for
              information and contact only. You cannot buy a subscription or
              make a payment on it.
            </p>
          ),
        },
        {
          id: "radio-providers",
          title: "Radio providers and other companies",
          body: (
            <p>
              Satellite radio programming is supplied by third parties under
              their own terms. They control prices, channel line-ups, coverage,
              activation, billing, cancellation and refunds. Any subscription
              you take is a contract between you and that provider.
            </p>
          ),
        },
        {
          id: "fees",
          title: "Fees",
          body: (
            <p>
              Sending a request through this website is free. {site.serviceFee} If a
              service fee applies to further assistance, we will tell you the amount and ask
              for your agreement before any work begins. Your phone company may
              charge for calls.
            </p>
          ),
        },
        {
          id: "your-responsibilities",
          title: "Your responsibilities",
          body: (
            <ul>
              <li>
                Give us accurate information about your vehicle and radio.
              </li>
              <li>
                Read the provider’s terms before you confirm any subscription.
              </li>
              <li>
                Only try suggested steps while safely parked, never while
                driving.
              </li>
              <li>Use this website lawfully and without disrupting it.</li>
            </ul>
          ),
        },
        {
          id: "information",
          title: "Information on this website",
          body: (
            <p>
              We take care to keep information accurate, but radios, vehicles
              and plans vary and general guidance may not fit yours. Confirm
              important details with your provider, dealer or owner’s manual
              before relying on them. Please also read our{" "}
              <Link href="/disclaimer">Disclaimer</Link>.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Our responsibility to you",
          body: (
            <p>
              To the extent the law allows, we are not responsible for losses
              caused by the acts, decisions or service failures of radio
              providers, vehicle makers and other third parties. Nothing in
              these terms limits rights or liability that cannot be limited by
              law.
            </p>
          ),
        },
        {
          id: "content",
          title: "Use of our content",
          body: (
            <p>
              The TravelVias name, logo and original text on this website belong
              to us. You may view and print pages for personal use. Please ask
              before reproducing them for any other purpose.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes and questions",
          body: (
            <p>
              We may update these terms from time to time, and the date at the
              top shows the latest version. Send questions to{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
