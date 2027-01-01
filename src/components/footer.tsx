import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { serviceLinks } from "@/lib/services";
import { independenceNotice, legalNotice, site } from "@/lib/site";
import { Logo } from "./logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/radio-plans", label: "Radio Plans" },
  { href: "/services", label: "Radio Services" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About Us" },

  { href: "/contact", label: "Contact Us" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
];

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="on-dark bg-navy-deep text-white/75">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_1.1fr_1.2fr] lg:py-20">
        <div>
          <Link
            href="/"
            aria-label="TravelVias home"
            className="inline-block rounded-lg"
          >
            <Logo tone="white" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">
            Independent help with satellite radio activation, signal, channels
            and subscriptions, from people you can talk to.
          </p>
        </div>
        <FooterList title="Quick links" links={quickLinks} />
        <FooterList title="Services" links={serviceLinks} />
        <div>
          <h2 className="text-lg font-bold text-white">Contact</h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a
                href={site.phone.href}
                className="flex items-center gap-3 py-2 font-bold text-white hover:text-amber"
              >
                <Phone
                  className="size-4.5 shrink-0 text-amber"
                  aria-hidden="true"
                />
                {site.phone.display}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 py-2 break-all hover:text-white"
              >
                <Mail
                  className="size-4.5 shrink-0 text-amber"
                  aria-hidden="true"
                />
                {site.email}
              </a>
            </li>
            {site.hours && (
              <li className="flex items-center gap-3 py-2">
                <Clock
                  className="size-4.5 shrink-0 text-amber"
                  aria-hidden="true"
                />
                {site.hours}
              </li>
            )}
            <li className="flex items-start gap-3 py-2">
              <MapPin
                className="mt-1 size-4.5 shrink-0 text-amber"
                aria-hidden="true"
              />
              <address className="leading-relaxed not-italic">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/12">
        <div className="shell py-8 text-sm">
          <p className="max-w-4xl leading-relaxed">
            {legalNotice} {independenceNotice}
          </p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-block py-1.5 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
