import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";

export function ServiceCard({
  service,
  wide = false,
}: {
  service: Service;
  wide?: boolean;
}) {
  const Icon = service.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div
        className={`relative overflow-hidden ${wide ? "aspect-16/8" : "aspect-16/10"}`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={
            wide
              ? "(min-width: 64rem) 37rem, 100vw"
              : "(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="relative flex flex-1 flex-col p-6 pt-10 lg:p-8 lg:pt-11">
        <span className="absolute -top-7 left-6 grid size-14 place-items-center rounded-2xl border-4 border-white bg-navy text-amber lg:left-8">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <h3 className="text-[1.4rem] leading-tight font-extrabold tracking-tight text-navy">
          {service.title}
        </h3>
        <p className="mt-3 mb-6 leading-relaxed text-slate">
          {service.summary}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-line px-4 font-bold text-royal transition-colors group-hover:border-royal group-hover:bg-royal group-hover:text-white after:absolute after:inset-0"
        >
          Learn More
          <span className="sr-only">about {service.title}</span>
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

/** Two wide cards lead, three follow. */
export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
      {services.map((service, index) => (
        <li
          key={service.slug}
          className={
            index < 2 ? "lg:col-span-3" : "last:sm:col-span-2 lg:col-span-2"
          }
        >
          <ServiceCard service={service} wide={index < 2} />
        </li>
      ))}
    </ul>
  );
}
