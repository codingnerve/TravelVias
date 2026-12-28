import { Check, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, CallButton } from "@/components/button";
import { ContactCta } from "@/components/contact-cta";
import { FaqAccordion } from "@/components/faq";
import { FaqJsonLd, JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return { title: "Page not found" };
  return pageMetadata(
    service.title,
    `${service.summary} Independent help by phone.`,
    `/services/${service.slug}`,
  );
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const contactHref = `/contact?service=${service.slug}`;
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        title={service.heroTitle}
        text={service.heroText}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Radio Services" },
        ]}
        current={service.title}
      >
        <CallButton />
        <ButtonLink href={contactHref} variant="ghost">
          Send a request
        </ButtonLink>
      </PageHero>

      <section className="section-y bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="title-2 text-navy">{service.detailTitle}</h2>
              <div className="mt-6 max-w-[65ch] space-y-5 text-lg leading-relaxed text-slate">
                {service.details.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-12">
              <h3 className="text-2xl font-extrabold tracking-tight text-navy">
                What we can help with
              </h3>
              <ul className="mt-5 max-w-[65ch] border-t border-line">
                {service.helpWith.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 border-b border-line py-4 text-lg leading-snug"
                  >
                    <Check
                      className="mt-0.5 size-5 shrink-0 text-royal"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <aside className="on-dark rounded-3xl rounded-br-[4rem] bg-navy p-7 text-white sm:p-9">
              <h2 className="text-2xl font-extrabold tracking-tight">
                Before you call
              </h2>
              <p className="mt-2 text-white/75">
                Useful to have nearby, if you can:
              </p>
              <ul className="mt-5 space-y-3.5">
                {service.haveReady.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug">
                    <span
                      className="mt-1.5 size-2.5 shrink-0 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <CallButton className="mt-8 w-full px-4!">
                Call {site.phone.display}
              </CallButton>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="shell">
          <Reveal>
            <h2 className="title-2 text-navy">Why it helps to ask first</h2>
          </Reveal>
          <Reveal className="mt-12">
            <ul className="grid gap-6 md:grid-cols-3">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit.title}
                  className="rounded-2xl border-t-4 border-amber bg-white p-7 shadow-card lg:p-8"
                >
                  <h3 className="text-xl font-extrabold text-navy">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate">
                    {benefit.text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex gap-4 rounded-2xl bg-royal/8 p-6 leading-relaxed lg:px-8">
              <Info
                className="mt-0.5 size-5.5 shrink-0 text-royal"
                aria-hidden="true"
              />
              <span>
                <strong className="text-navy">Good to know: </strong>
                {service.goodToKnow}
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="title-2 text-navy">Common questions</h2>
            <h3 className="mt-10 font-bold text-navy">
              Other ways we can help
            </h3>
            <ul className="mt-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="inline-block py-1.5 font-semibold text-royal underline-offset-4 hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <FaqAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      <ContactCta contactHref={contactHref} />
      <FaqJsonLd items={service.faqs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${site.url}/services/${service.slug}`,
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </>
  );
}
