"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { site } from "@/lib/site";

const symptoms = [
  {
    label: "Not activated",
    title: "Find your Radio ID first",
    text: "Switch to the satellite band and tune to channel 0. Many radios show the ID there.",
    href: "/services/radio-activation",
  },
  {
    label: "No signal",
    title: "Move into open sky",
    text: "Park outdoors, away from garages and trees, and leave the radio on for a few minutes.",
    href: "/services/signal-reception",
  },
  {
    label: "Lost channels",
    title: "Check for a line-up change",
    text: "The channel may have a new number. If most are gone, a signal refresh may be needed.",
    href: "/services/missing-channels",
  },
  {
    label: "No sound",
    title: "Try another source",
    text: "Switch to FM. If that is silent too, the problem is the audio system, not the satellite.",
    href: "/services/radio-troubleshooting",
  },
];

/** Styled like a car receiver: the presets pick a symptom, the display answers. */
export function RadioCheck() {
  const [active, setActive] = useState(0);
  const id = useId();
  const current = symptoms[active];

  return (
    <div className="rounded-3xl border border-white/15 bg-navy-deep/90 p-5 shadow-lift sm:p-7">
      <h2 className="text-xl font-extrabold">What is your radio doing?</h2>

      <div
        id={id}
        aria-live="polite"
        className="mt-4 flex min-h-46 flex-col rounded-2xl bg-amber p-5 text-navy"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
          >
            <p className="font-display text-xl leading-tight font-extrabold">
              {current.title}
            </p>
            <p className="mt-2 leading-snug font-medium">{current.text}</p>
            <Link
              href={current.href}
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold underline underline-offset-4 focus-visible:outline-navy!"
            >
              More on this
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </m.div>
        </AnimatePresence>
        <div
          aria-hidden="true"
          className="relative mt-auto h-3 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_1.5px,transparent_1.5px_12.5%)] opacity-80"
        >
          <span
            className="absolute -top-1.5 h-6 w-1 -translate-x-1/2 rounded-full bg-danger transition-[left] duration-300"
            style={{ left: `${12.5 + active * 25}%` }}
          />
        </div>
      </div>

      <div
        role="group"
        aria-label="Choose what your radio is doing"
        className="mt-4 grid grid-cols-2 gap-2.5"
      >
        {symptoms.map((symptom, index) => (
          <button
            key={symptom.label}
            type="button"
            aria-pressed={index === active}
            aria-controls={id}
            onClick={() => setActive(index)}
            className="min-h-12 rounded-xl border border-white/20 px-3 font-bold transition-colors hover:border-white aria-pressed:border-amber aria-pressed:text-amber-light"
          >
            {symptom.label}
          </button>
        ))}
      </div>

      <a
        href={site.phone.href}
        className="mt-4 flex min-h-13 items-center gap-3 rounded-xl bg-white px-5 font-bold text-navy transition-colors hover:bg-mist"
      >
        <Phone className="size-4.5 text-royal" aria-hidden="true" />
        {site.phone.display}
        <span className="ml-auto hidden text-sm font-medium text-slate sm:inline">
          Talk it through
        </span>
      </a>
    </div>
  );
}
