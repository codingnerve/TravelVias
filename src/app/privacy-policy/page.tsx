import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { legalNotice, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy",
  "How TravelVias collects, uses and protects the information you share by phone or through our request form.",
  "/privacy-policy",
);

const email = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What we collect when you contact us, why we need it and the choices you have."
      updated="January 1, 2027"
      sections={[
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              {legalNotice && <p>{legalNotice}</p>}
              <p>When you send a request, we collect the details you enter:</p>
              <ul>
                <li>your full name, email address and phone number</li>
                <li>the type of radio service you are asking about</li>
                <li>anything you choose to include in your message</li>
              </ul>
              <p>
                If you call, we may note the details needed to help you, such as
                your vehicle and Radio ID. Our hosting provider may also record
                standard technical information, such as IP address and browser
                type, to run and protect the website.
              </p>
              <p>
                Google tags on this website also collect information about your
                visit. See <a href="#cookies">Cookies and advertising</a>.
              </p>
            </>
          ),
        },
        {
          id: "what-not-to-send",
          title: "What not to send",
          body: (
            <p>
              Please do not send card numbers, account passwords or other
              sensitive information through the request form. The form does not
              ask for them.
            </p>
          ),
        },
        {
          id: "how-we-use-it",
          title: "How we use it",
          body: (
            <>
              <p>We use your information to:</p>
              <ul>
                <li>
                  reply to your request and provide the assistance you ask for
                </li>
                <li>
                  keep a record of our conversation in case you contact us again
                </li>
                <li>measure and improve our advertising</li>
                <li>protect the website from misuse</li>
                <li>meet our legal obligations</li>
              </ul>
            </>
          ),
        },
        {
          id: "sharing",
          title: "When we share it",
          body: (
            <p>
              We do not sell your personal information for money. We may share
              it with service providers that help us receive and manage
              requests, with Google for advertising measurement as described
              under <a href="#cookies">Cookies and advertising</a>, with
              your radio provider when you ask us to contact them for you, or
              when the law requires it.
            </p>
          ),
        },
        {
          id: "retention",
          title: "How long we keep it",
          body: (
            <p>
              We keep request details for as long as we need them to help you
              and to meet legal or record-keeping requirements. After that, we
              delete them.
            </p>
          ),
        },
        {
          id: "your-choices",
          title: "Your choices",
          body: (
            <p>
              You can ask for a copy of the information we hold about you, ask
              us to correct it or ask us to delete it. Depending on where you
              live, you may have further rights under local law. Write to{" "}
              {email} and we may ask you to confirm your identity before we act.
            </p>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and advertising",
          body: (
            <>
              <p>
                This website uses Google Tag Manager and Google Ads tags to
                measure how our advertising performs. They may set or read
                cookies and collect information such as your IP address, browser
                and device details, the pages you view and your interactions
                with them, including links and forms.
              </p>
              <p>
                The tags may also detect an email address, phone number or
                postal address that you enter on this website and send it to
                Google in hashed form, to match a request with an ad.
              </p>
              <p>
                You can block or delete cookies in your browser settings and
                manage ad personalization in{" "}
                <a href="https://myadcenter.google.com/">Google My Ad Center</a>
                . Read{" "}
                <a href="https://policies.google.com/technologies/partner-sites">
                  how Google uses information from sites that use its services
                </a>
                .
              </p>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Questions about this policy can be sent to {email} or by mail to{" "}
              {site.address.street}, {site.address.city}, {site.address.state}{" "}
              {site.address.zip}.
            </p>
          ),
        },
      ]}
    />
  );
}
