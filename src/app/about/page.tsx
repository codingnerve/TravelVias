import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, CallButton } from "@/components/button";
import { ContactCta } from "@/components/contact-cta";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { independenceNotice, legalNotice } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "About Us",
  "TravelVias is an independent satellite radio assistance service based in Irving, Texas. Read about our mission, our vision and how we help drivers.",
  "/about",
);

const approach = [
  {
    title: "Listen first",
    text: "What the radio does, when it started and what changed. Those three answers often point straight at the cause.",
  },
  {
    title: "Say it plainly",
    text: "We say “the button on the left”, not “the head unit interface”. If we use a technical word, we explain it.",
  },
  {
    title: "Be honest about limits",
    text: "Providers control subscriptions and dealers repair hardware. When something is out of our hands, we tell you who can act on it.",
  },
  {
    title: "Leave the choice with you",
    text: "You can stop, think or go straight to your provider at any point. Good help makes a decision easier. It does not make it for you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Good company for the drive"
        text="TravelVias is an independent service for drivers who want their satellite radio working, and a real person to help them get there."
        image="/images/boombox.jpg"
        imageAlt="Classic silver boombox on a stone ledge beside a potted plant"
        crumbs={[{ href: "/", label: "Home" }]}
        current="About Us"
      >
        <CallButton />
        <ButtonLink href="/services" variant="ghost">
          See our services
        </ButtonLink>
      </PageHero>

      <section className="section-y bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="title-2 text-navy">
              “Via” means by way of. That is where we fit in.
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate">
            <p>
              Satellite radio is simple when it works. When it does not, you can
              find yourself between a car dealer, a radio provider and a manual
              the size of a phone book, with each one pointing to the others.
            </p>
            <p>
              TravelVias helps with the part in the middle. We talk with drivers
              about activation, signal, missing channels and subscriptions, and
              help them work out what is wrong and who can put it right.
            </p>
            <p>
              We work by phone and request form, because most radio problems are
              easier to solve when you can describe what is on the screen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <Reveal className="shell grid overflow-hidden lg:grid-cols-2">
          <div className="rounded-t-3xl bg-royal p-8 text-white sm:p-12 lg:rounded-l-3xl lg:rounded-tr-none lg:p-16">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Our mission
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-white/90">
              To give every driver who contacts us clear, honest help, so they
              understand the problem before they spend money on it.
            </p>
          </div>
          <div className="rounded-b-3xl bg-navy p-8 text-white sm:p-12 lg:rounded-r-3xl lg:rounded-bl-none lg:p-16">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Our vision
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-white/90">
              Radio that is as easy to sort out as it is to enjoy, with
              straightforward answers and no surprises on the bill.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section-y bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:gap-20">
          <Reveal>
            <h2 className="title-2 text-navy">How we support you</h2>
            <dl className="mt-10 border-t border-line">
              {approach.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 border-b border-line py-7 sm:grid-cols-[13rem_1fr] sm:gap-8"
                >
                  <dt className="font-display text-xl leading-tight font-extrabold text-navy">
                    {item.title}
                  </dt>
                  <dd className="leading-relaxed text-slate">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="relative min-h-96 overflow-hidden rounded-3xl rounded-br-[5rem]">
            <Image
              src="/images/classic-radio.jpg"
              alt="Vintage push-button car radio in a pink and red dashboard"
              fill
              sizes="(min-width: 64rem) 30rem, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <Reveal className="shell">
          <div className="border-l-4 border-amber pl-6 sm:pl-10">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy">
              Independent, and clear about it
            </h2>
            <p className="mt-4 max-w-[70ch] text-lg leading-relaxed text-slate">
              {legalNotice} {independenceNotice} Company names may come up when we discuss
              your radio, but only to describe the service you are asking about.
            </p>
            <ButtonLink href="/disclaimer" variant="outline" className="mt-7">
              Read our disclaimer
            </ButtonLink>
          </div>
        </Reveal>
      </section>

      <div className="bg-white pt-18 lg:pt-28">
        <ContactCta title="Radio not behaving?" />
      </div>
    </>
  );
}
