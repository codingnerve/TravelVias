import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { href: string; label: string };

export function PageHero({
  title,
  text,
  image,
  imageAlt,
  crumbs,
  current,
  children,
}: {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  current: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark bg-navy text-white lg:grid lg:min-h-125 lg:grid-cols-2">
      <div className="mx-auto flex w-full max-w-3xl flex-col justify-center px-5 py-12 md:px-8 lg:mr-0 lg:max-w-[38.5rem] lg:py-20 lg:pr-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-1.5">
                <Link href={crumb.href} className="py-1 hover:text-white">
                  {crumb.label}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="text-white">
              {current}
            </li>
          </ol>
        </nav>
        <h1 className="mt-6 text-[clamp(2.3rem,1.6rem+2.6vw,3.7rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/80">
          {text}
        </p>
        {children && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>
        )}
      </div>
      <div className="relative h-64 overflow-hidden sm:h-80 lg:h-auto lg:rounded-bl-[5rem]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="hero-image object-cover"
        />
      </div>
    </section>
  );
}
