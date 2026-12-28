"use client";

import * as m from "framer-motion/m";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/lib/content";

/** Answers stay in the HTML when closed; `inert` keeps them out of the tab order. */
export function FaqAccordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const id = useId();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={`${id}-q${index}`}
                aria-expanded={open}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold text-navy transition-colors hover:text-royal"
              >
                {item.question}
                <Plus
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-royal transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                />
              </button>
            </h3>
            <m.div
              data-faq-answer
              id={`${id}-a${index}`}
              role="region"
              aria-labelledby={`${id}-q${index}`}
              inert={!open}
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-[65ch] pb-6 leading-relaxed text-slate">
                {item.answer}
              </p>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
