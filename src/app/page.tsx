import { ArrowRight, Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink, CallButton } from "@/components/button";
import { ContactCta } from "@/components/contact-cta";
import { CustomerFeedback } from "@/components/customer-feedback";
import { FaqAccordion } from "@/components/faq";
import { FaqJsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { RadioCheck } from "@/components/radio-check";
import { ServiceGrid } from "@/components/service-card";
import { generalFaqs } from "@/lib/content";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata("Satellite Radio Assistance", site.description, "/"),
  title: { absolute: `${site.name} | Satellite Radio Assistance` },
};

const weDo = [
  "Talk with you person to person, by phone or in writing",
  "Suggest simple checks you can do from the driver’s seat",
  "Explain plans, trials and renewals in everyday language",
  "Tell you when your provider or dealer is the one to call",
];

const weDoNot = [
  "Claim to be your radio provider or vehicle maker",
  "Promise a fix before we know the cause",
  "Ask for card details or passwords through this website",
  "Push you to decide while you are on the phone",
];

const steps = [
  {
    title: "Call or send a request",
    text: "Tell us what your radio is doing. Your own words are fine, and so is “it just stopped”.",
  },
  {
    title: "Check it together",
    text: "Sitting in your parked car, you try a few simple steps while we listen to what changes.",
  },
  {
    title: "Know your next move",
    text: "Sorted, a call to your provider or a visit to a shop. You will know which, and why.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src="/images/hero-drive.jpg"
            alt="Driver at the wheel at sunset, with the car radio lit beside them"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="hero-image object-cover object-[62%_50%]"
          />
          <div className="absolute inset-0 bg-navy/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy lg:from-15% lg:via-navy/80 lg:via-50% lg:to-navy/25" />
        </div>
        <div className="shell grid items-center gap-12 py-14 lg:min-h-[min(46rem,calc(100dvh-7.25rem))] lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-16">
          <div>
            <h1 className="title-1">
              <span className="block">Your Drive.</span>{" "}
              <span className="block text-amber">Your Radio.</span>{" "}
              <span className="block">Our Assistance.</span>
            </h1>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-white/85 lg:text-xl lg:leading-relaxed">
              Radio gone quiet? Talk to a person about satellite radio
              activation, signal problems, missing channels and subscriptions.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallButton className="min-h-14! px-7!" />
              <ButtonLink
                href="/contact"
                variant="ghost"
                className="min-h-14! px-7!"
              >
                Contact Us
              </ButtonLink>
            </div>
            <p className="mt-6 max-w-[46ch] text-sm text-white/80">
              Independent service. Not affiliated with SiriusXM or any vehicle
              maker. Activation and billing are handled by your radio provider.
            </p>
          </div>
          <RadioCheck />
        </div>
      </section>

      <div className="bg-amber text-navy">
        <ul className="shell flex flex-col items-center justify-center gap-x-14 gap-y-1 py-4 text-center font-display text-lg font-extrabold md:flex-row">
          <li>Activation help</li>
          <li>Signal and channel checks</li>
          <li>Straight answers on plans</li>
        </ul>
      </div>

      <section className="section-y">
        <div className="shell">
          <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="title-2 text-navy">Radio help, sorted by problem</h2>
            <p className="max-w-[56ch] text-lg leading-relaxed text-slate">
              A new car, a silent speaker or a station that has vanished. Start
              with the closest match and we will take it from there.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <ServiceGrid services={services} />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-stretch lg:gap-20">
          <Reveal className="relative min-h-80 overflow-hidden rounded-3xl rounded-bl-[5rem]">
            <Image
              src="/images/hero-road.jpg"
              alt="Yellow camper van driving towards red sandstone cliffs on an open desert road"
              fill
              sizes="(min-width: 64rem) 32rem, 100vw"
              className="object-cover object-[12%_50%]"
            />
          </Reveal>
          <Reveal className="lg:py-6">
            <h2 className="title-2 text-navy">Why choose TravelVias</h2>
            <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-slate">
              Help over the phone only works if you know who is on the other
              end. So here is exactly what you can expect from us, and what you
              cannot.
            </p>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8">
              <div>
                <h3 className="border-b-3 border-amber pb-3 text-xl font-extrabold text-navy">
                  What we do
                </h3>
                <ul>
                  {weDo.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-line py-4 leading-snug"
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
              </div>
              <div>
                <h3 className="border-b-3 border-navy pb-3 text-xl font-extrabold text-navy">
                  What we do not do
                </h3>
                <ul>
                  {weDoNot.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-line py-4 leading-snug text-slate"
                    >
                      <Minus
                        className="mt-0.5 size-5 shrink-0"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="section-y bg-navy text-white">
        <div className="shell">
          <Reveal>
            <h2 className="title-2 max-w-[18ch]">
              Three steps to a radio that makes sense
            </h2>
          </Reveal>
          <Reveal className="mt-14">
            <ol className="grid lg:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="group relative pb-10 pl-16 last:pb-0 lg:pt-16 lg:pr-8 lg:pb-0 lg:pl-0"
                >
                  {/* Route line between stops */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-0 left-4.5 w-1 rounded-full bg-white/20 group-last:hidden lg:top-4.5 lg:right-0 lg:bottom-auto lg:left-3 lg:h-1 lg:w-auto"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-amber font-display text-lg font-extrabold text-navy ring-8 ring-navy"
                  >
                    {index + 1}
                  </span>
                  <h3 className="pt-1.5 text-xl font-extrabold lg:pt-0">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-[42ch] leading-relaxed text-white/75">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
          <Reveal>
            <h2 className="title-2 text-navy">Try these before you call</h2>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-slate">
              Some radio problems clear up in a few minutes. Our support page
              has short guides you can follow from a parked car.
            </p>
            <ul className="mt-8 border-t border-line">
              {guides.map((guide) => (
                <li key={guide.id} className="border-b border-line">
                  <Link
                    href={`/support#${guide.id}`}
                    className="group flex items-center justify-between gap-4 py-5 text-lg font-bold text-navy transition-colors hover:text-royal"
                  >
                    {guide.title}
                    <ArrowRight
                      className="size-5 shrink-0 text-royal transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="relative min-h-80 overflow-hidden rounded-3xl rounded-br-[5rem] lg:min-h-125">
            <Image
              src="/images/driver-phone.jpg"
              alt="View from the back seat of a car on a forest road, with a phone mounted by the radio"
              fill
              sizes="(min-width: 64rem) 34rem, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <CustomerFeedback />

      <section id="faq" className="section-y bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title-2 text-navy">Good questions to ask first</h2>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-slate">
              If yours is not here, ask it on the phone or send it to us.
            </p>
            <ButtonLink href="/contact" variant="outline" className="mt-7">
              Ask a question
            </ButtonLink>
          </Reveal>
          <Reveal>
            <FaqAccordion items={generalFaqs} />
          </Reveal>
        </div>
        <FaqJsonLd items={generalFaqs} />
      </section>

      <ContactCta />
    </>
  );
}
