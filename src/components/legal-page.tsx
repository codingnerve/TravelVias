import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="shell py-14 lg:py-20">
          <h1 className="text-[clamp(2.3rem,1.6rem+2.6vw,3.7rem)] leading-tight font-extrabold tracking-[-0.03em]">
            {title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-white/80">
            {intro}
          </p>
          <p className="mt-6 text-sm text-white/70">Last updated: {updated}</p>
        </div>
      </section>
      <div className="bg-white">
        <div className="shell grid gap-10 py-14 lg:grid-cols-[17rem_1fr] lg:gap-20 lg:py-20">
          <nav
            aria-label="On this page"
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="font-bold text-navy">On this page</h2>
            <ul className="mt-3 border-l-2 border-line">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block py-1.5 pl-4 text-slate hover:text-royal"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[68ch] space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-slate [&_a]:font-semibold [&_a]:text-royal [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
