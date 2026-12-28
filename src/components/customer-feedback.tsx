import { testimonials } from "@/lib/content";
import { site } from "@/lib/site";
import { buttonClass } from "./button";
import { Reveal } from "./reveal";

export function CustomerFeedback() {
  return (
    <section className="section-y">
      <div className="shell">
        {testimonials.length > 0 ? (
          <Reveal>
            <h2 className="title-2 text-navy">What customers tell us</h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item) => (
                <li
                  key={item.quote}
                  className="rounded-2xl bg-white p-8 shadow-card"
                >
                  <figure className="flex h-full flex-col">
                    <blockquote className="text-lg leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-auto pt-6">
                      <span className="block font-bold text-navy">
                        {item.name}
                      </span>
                      <span className="text-slate">{item.context}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : (
          <Reveal className="grid gap-8 rounded-3xl border border-line bg-white p-7 shadow-card sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-16">
            <h2 className="title-2 text-navy">
              Customer testimonials, only when they are real
            </h2>
            <div>
              <p className="text-lg leading-relaxed text-slate">
                You will not find invented quotes or stock-photo customers here.
                This space is for feedback from people we have actually helped,
                published with their permission.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate">
                Have you used TravelVias? Tell us how it went, good or bad.
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Feedback for TravelVias")}`}
                className={buttonClass("outline", "mt-7")}
              >
                Share your feedback
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
