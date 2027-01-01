import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CallButton } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Contact Us",
  `Call TravelVias at ${site.phone.display} or send a request about satellite radio activation, signal, channels or subscriptions.`,
  "/contact",
);

const options = services.map(({ slug, title }) => ({
  value: slug,
  label: title,
}));

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <>
      <PageHero
        title="Let’s talk about your radio"
        text="Calling is the quickest way to get an answer. If you would rather write, the form below reaches the same team."
        image="/images/telephone.jpg"
        imageAlt="Vintage rotary telephone on a dark blue background"
        crumbs={[{ href: "/", label: "Home" }]}
        current="Contact Us"
      >
        <CallButton />
      </PageHero>

      <section className="section-y">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-card sm:p-10 lg:p-12">
            <Suspense fallback={<FormSkeleton />}>
              <PrefilledForm searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="space-y-10 lg:pt-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                Reach us directly
              </h2>
              <ul className="mt-4 border-t border-line">
                <ContactRow icon={<Phone />} label="Phone">
                  <a
                    href={site.phone.href}
                    className="font-bold text-royal hover:underline"
                  >
                    {site.phone.display}
                  </a>
                </ContactRow>
                <ContactRow icon={<Mail />} label="Email">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-bold break-all text-royal hover:underline"
                  >
                    {site.email}
                  </a>
                </ContactRow>
                {site.hours && (
                  <ContactRow icon={<Clock />} label="Hours">
                    {site.hours}
                  </ContactRow>
                )}
                <ContactRow icon={<MapPin />} label="Address">
                  <address className="not-italic">
                    {site.legalName && (
                      <>
                        {site.legalName}
                        <br />
                      </>
                    )}
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.state} {site.address.zip}
                  </address>
                </ContactRow>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">
                Calling from your car?
              </h2>
              <p className="mt-3 leading-relaxed text-slate">
                Good idea, as long as you are parked. Choose a spot outdoors
                with a clear view of the sky, switch the radio on and keep your
                Radio ID nearby if you have it.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

async function PrefilledForm({
  searchParams,
}: {
  searchParams: PageProps<"/contact">["searchParams"];
}) {
  const { service } = await searchParams;
  const match = options.find((option) => option.value === service);
  return <ContactForm options={options} defaultService={match?.value} />;
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4 border-b border-line py-5 [&_svg]:mt-0.5 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-royal">
      <span aria-hidden="true">{icon}</span>
      <div>
        <p className="text-sm text-slate">{label}</p>
        <div className="mt-0.5 text-lg">{children}</div>
      </div>
    </li>
  );
}

function FormSkeleton() {
  return (
    <div role="status" className="motion-safe:animate-pulse">
      <span className="sr-only">Loading the request form</span>
      <div className="h-9 w-56 rounded-lg bg-line" />
      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-20 rounded-xl bg-mist" />
        ))}
        <div className="h-48 rounded-xl bg-mist sm:col-span-2" />
      </div>
      <div className="mt-8 h-13 w-44 rounded-xl bg-line" />
    </div>
  );
}
