import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, CallButton } from "@/components/button";
import { serviceLinks } from "@/lib/services";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-32">
      <div>
        <h1 className="title-2 max-w-[16ch] text-navy">
          Nothing on this frequency
        </h1>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-slate">
          The page may have moved, or the address may have a typo. The homepage
          is a good place to tune back in.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <CallButton variant="outline" />
        </div>
      </div>
      <nav aria-label="Services" className="lg:pt-2">
        <h2 className="text-xl font-extrabold text-navy">
          Looking for radio help?
        </h2>
        <ul className="mt-4 border-t border-line">
          {serviceLinks.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link
                href={link.href}
                className="block py-3.5 font-semibold text-royal hover:underline"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
