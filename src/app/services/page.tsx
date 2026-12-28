import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, CallButton } from "@/components/button";
import { ContactCta } from "@/components/contact-cta";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { ServiceGrid } from "@/components/service-card";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

export const metadata: Metadata = pageMetadata(
  "Satellite Radio Services",
  "Independent help with satellite radio activation, signal and reception, missing channels, subscriptions and troubleshooting.",
  "/services",
);

const situations = [
  {
    need: "I just bought this car and the radio is locked",
    slug: "radio-activation",
  },
  { need: "It keeps saying Acquiring Signal", slug: "signal-reception" },
  { need: "My favorite station is gone", slug: "missing-channels" },
  {
    need: "My trial is ending and I am not sure what to do",
    slug: "subscription-help",
  },
  {
    need: "The screen is on but nothing comes out",
    slug: "radio-troubleshooting",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Every radio question, one phone number"
        text="From a first activation to a signal that keeps dropping, there is a person here to work through it with you."
        image="/images/console.jpg"
        imageAlt="Modern car dashboard with a radio screen and control dials"
        crumbs={[{ href: "/", label: "Home" }]}
        current="Radio Services"
      >
        <CallButton />
        <ButtonLink href="/contact" variant="ghost">
          Contact Us
        </ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="shell">
          <Reveal>
            <h2 className="title-2 text-navy">Our radio services</h2>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-slate">
              Five areas of help, and plenty of overlap between them. If you are
              not sure which one fits, call and describe the problem.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <ServiceGrid services={services} />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="title-2 text-navy">Not sure where to start?</h2>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-slate">
              Find the sentence that sounds most like you.
            </p>
          </Reveal>
          <Reveal>
            <ul className="border-t border-line">
              {situations.map(({ need, slug }) => {
                const service = services.find((item) => item.slug === slug)!;
                return (
                  <li
                    key={slug}
                    className="relative border-b border-line py-5 transition-colors hover:bg-mist"
                  >
                    <p className="text-lg leading-snug font-medium">“{need}”</p>
                    <SituationLink href={`/services/${slug}`}>
                      {service.title}
                    </SituationLink>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}

function SituationLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="mt-1.5 inline-block font-bold text-royal underline-offset-4 after:absolute after:inset-0 hover:underline"
    >
      {children}
    </Link>
  );
}
