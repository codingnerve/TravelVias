import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { independenceNotice, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Disclaimer",
  "TravelVias is an independent satellite radio assistance service with no affiliation to SiriusXM or any vehicle maker.",
  "/disclaimer",
);

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="Who we are, who we are not and what we cannot promise."
      updated="December 28, 2026"
      sections={[
        {
          id: "independence",
          title: "We are independent",
          body: <p>{independenceNotice}</p>,
        },
        {
          id: "names",
          title: "Company names and trademarks",
          body: (
            <p>
              Company names, logos and trademarks belong to their owners. If one
              is mentioned on this website or during a call, it is only to
              identify the service being discussed. It does not suggest a
              partnership.
            </p>
          ),
        },
        {
          id: "no-guarantee",
          title: "No guaranteed outcomes",
          body: (
            <p>
              We cannot guarantee that a radio will work again, or promise
              prices, channels, coverage, refunds or the approval of any
              request. Subscription decisions rest with the radio provider.
            </p>
          ),
        },
        {
          id: "general-information",
          title: "General information only",
          body: (
            <p>
              Our guides describe common steps, and your radio may work
              differently. Follow your owner’s manual, and leave wiring and
              repairs to a qualified technician. Never operate or troubleshoot a
              radio in a way that distracts you from driving.
            </p>
          ),
        },
        {
          id: "direct-contact",
          title: "You can always go direct",
          body: (
            <p>
              You are free to contact your radio provider or dealer yourself,
              and many requests can be handled that way without extra cost. Our
              assistance is optional.
            </p>
          ),
        },
        {
          id: "imagery",
          title: "Photography",
          body: (
            <p>
              Photographs on this website are illustrative. They do not show
              TravelVias staff or customers, and vehicles or brands that appear
              in them have no connection with us.
            </p>
          ),
        },
        {
          id: "questions",
          title: "Questions",
          body: (
            <p>
              Contact us at <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
              <a href={site.phone.href}>{site.phone.display}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
