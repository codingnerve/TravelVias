import type { Metadata } from "next";
import { ButtonLink, CallButton } from "@/components/button";
import { ContactCta } from "@/components/contact-cta";
import { FaqAccordion } from "@/components/faq";
import { FaqJsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { supportFaqs } from "@/lib/content";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Satellite Radio Support",
  "Short guides to finding your Radio ID, preparing for a signal refresh, clearing a No Signal message and checking a radio charge.",
  "/support",
);

export default function SupportPage() {
  return (
    <>
      <PageHero
        title="Start with a few simple checks"
        text="Follow a short guide from your parked car, or call and we will go through it with you."
        image="/images/driver-phone.jpg"
        imageAlt="View from the back seat of a car on a forest road, with a phone mounted by the radio"
        crumbs={[{ href: "/", label: "Home" }]}
        current="Support"
      >
        <CallButton />
        <ButtonLink href="/contact" variant="ghost">
          Send a request
        </ButtonLink>
      </PageHero>

      <section className="section-y bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
          <nav
            aria-label="Guides"
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="text-2xl font-extrabold tracking-tight text-navy">
              Guides
            </h2>
            <ul className="mt-4 border-l-2 border-line">
              {guides.map((guide) => (
                <li key={guide.id}>
                  <a
                    href={`#${guide.id}`}
                    className="block py-2 pl-4 font-medium text-slate hover:text-royal"
                  >
                    {guide.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16 lg:space-y-20">
            {guides.map((guide) => (
              <section key={guide.id} id={guide.id}>
                <h2 className="text-3xl font-extrabold tracking-tight text-navy">
                  {guide.title}
                </h2>
                <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-slate">
                  {guide.intro}
                </p>
                <ol className="mt-7 max-w-3xl border-t border-line">
                  {guide.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-5 border-b border-line py-4.5 text-lg leading-snug"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-navy font-display text-base font-extrabold text-amber"
                      >
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 max-w-3xl rounded-2xl bg-royal/8 p-5 leading-relaxed">
                  <strong className="text-navy">Still stuck? </strong>
                  {guide.ifNot}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="title-2 text-navy">Common support questions</h2>
          </Reveal>
          <Reveal>
            <FaqAccordion items={supportFaqs} />
          </Reveal>
        </div>
      </section>

      <div className="bg-white pt-18 lg:pt-28">
        <ContactCta title="Rather have someone guide you?" />
      </div>
      <FaqJsonLd items={supportFaqs} />
    </>
  );
}
