import {
  Check,
  Laugh,
  Mic,
  Music,
  Newspaper,
  Smartphone,
  Trophy,
} from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink, CallButton } from "@/components/button";
import { ContactCta } from "@/components/contact-cta";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Satellite Radio Plans",
  "Understand the main types of satellite radio plan, what each usually includes and what to ask about price and renewal before you subscribe.",
  "/radio-plans",
);

const plans = [
  {
    name: "Music plans",
    suits: "Daily drives and background listening",
    points: [
      "Mostly music channels, across many genres",
      "Listening in one vehicle",
      "Usually the lowest regular price",
    ],
    ask: "Which talk, news or sports channels are left out?",
  },
  {
    name: "Full line-up plans",
    suits: "Sports fans and long-distance drivers",
    points: [
      "Music plus sports, news, talk and comedy",
      "Often includes listening in an app",
      "Some premium channels may need a newer radio",
    ],
    ask: "Can my radio receive every channel in this plan?",
  },
  {
    name: "Streaming plans",
    suits: "Cars without a satellite receiver",
    points: [
      "Listening on a phone, computer or smart speaker",
      "No satellite antenna needed",
      "Uses your mobile data on the road",
    ],
    ask: "Does this also cover the radio in my car?",
  },
];

const channels = [
  { icon: Music, name: "Music", text: "Channels by decade, genre and mood" },
  {
    icon: Trophy,
    name: "Sports",
    text: "Live games, analysis and sports talk",
  },
  { icon: Newspaper, name: "News", text: "National, world and business news" },
  { icon: Mic, name: "Talk", text: "Interviews, opinion and personalities" },
  {
    icon: Laugh,
    name: "Comedy",
    text: "Stand-up and shows for the long stretches",
  },
  {
    icon: Smartphone,
    name: "On demand",
    text: "App listening, when a plan includes it",
  },
];

const questions = [
  {
    title: "What is the price after the promotion?",
    text: "Introductory rates end. Ask for the regular price and the date it begins.",
  },
  {
    title: "Which fees and taxes are added?",
    text: "The advertised price may not be the total. Ask what your first full bill will be.",
  },
  {
    title: "Does it renew by itself?",
    text: "Many plans continue until you cancel. Put the renewal date in your calendar.",
  },
  {
    title: "How do I cancel?",
    text: "Know the method and any notice period before you give your card details.",
  },
];

export default function PlansPage() {
  return (
    <>
      <PageHero
        title="Choose a radio plan you will actually use"
        text="Plans differ more than their names suggest. Here is how the main types compare, and what to ask before you subscribe."
        image="/images/microphone.jpg"
        imageAlt="Chrome vintage microphone in front of warm, blurred lights"
        crumbs={[{ href: "/", label: "Home" }]}
        current="Radio Plans"
      >
        <CallButton />
        <ButtonLink href="/contact?service=subscription-help" variant="ghost">
          Ask about plans
        </ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="shell">
          <Reveal>
            <h2 className="title-2 text-navy">Three main types of plan</h2>
            <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-slate">
              This is a general guide, not a price list. Radio providers set
              their own plan names, prices and channels, and they change. Call
              us to talk through what fits, then confirm the details with the
              provider.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <ul className="grid gap-6 lg:grid-cols-3">
              {plans.map((plan) => (
                <li
                  key={plan.name}
                  className="flex flex-col rounded-2xl border-t-4 border-amber bg-white p-7 shadow-card lg:p-8"
                >
                  <h3 className="text-2xl font-extrabold tracking-tight text-navy">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-slate">Suits: {plan.suits}</p>
                  <ul className="mt-6 mb-7 space-y-3.5">
                    {plan.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-snug">
                        <Check
                          className="mt-0.5 size-5 shrink-0 text-royal"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto rounded-xl bg-mist p-4 leading-snug">
                    <strong className="block text-navy">Ask first</strong>
                    {plan.ask}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-navy text-white">
        <div className="shell">
          <Reveal>
            <h2 className="title-2">What you can listen to</h2>
          </Reveal>
          <Reveal className="mt-12">
            <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
              {channels.map(({ icon: Icon, name, text }) => (
                <li
                  key={name}
                  className="flex gap-5 border-t border-white/20 py-7"
                >
                  <Icon
                    className="mt-0.5 size-7 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xl font-extrabold">{name}</h3>
                    <p className="mt-1 leading-relaxed text-white/75">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/75">
              Line-ups depend on the provider, the plan and your radio.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title-2 text-navy">Four questions before you pay</h2>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-slate">
              Want a second opinion on an offer? Call {site.phone.display} and
              we will read it through with you.
            </p>
          </Reveal>
          <Reveal>
            <dl className="border-t border-line">
              {questions.map((question) => (
                <div key={question.title} className="border-b border-line py-6">
                  <dt className="font-display text-xl font-extrabold text-navy">
                    {question.title}
                  </dt>
                  <dd className="mt-2 max-w-[62ch] leading-relaxed text-slate">
                    {question.text}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <ContactCta contactHref="/contact?service=subscription-help" />
    </>
  );
}
