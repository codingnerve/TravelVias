"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import type { ServiceLink } from "@/lib/services";
import { site } from "@/lib/site";
import { CallButton } from "./button";
import { Logo } from "./logo";

type Props = { services: ServiceLink[] };

/** The path is unknown while the shell prerenders, so the bar renders without it first. */
export function Header({ services }: Props) {
  return (
    <>
      <div className="on-dark hidden bg-navy-deep text-sm text-white/80 xl:block">
        <div className="shell flex h-10 items-center justify-between">
          <p>Independent satellite radio assistance</p>
          <p>
            {site.address.city}, {site.address.state}
          </p>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <Suspense fallback={<HeaderBar services={services} pathname="" />}>
          <HeaderWithPath services={services} />
        </Suspense>
      </header>
    </>
  );
}

function HeaderWithPath({ services }: Props) {
  return <HeaderBar services={services} pathname={usePathname()} />;
}

function HeaderBar({ services, pathname }: Props & { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 80rem)");
    const close = () => setMenuOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className="rounded-lg px-3.5 py-2.5 font-semibold text-ink transition-colors hover:text-royal aria-[current=page]:text-royal"
    >
      {label}
    </Link>
  );

  return (
    <>
      <div className="shell flex h-19 items-center justify-between gap-2">
        <Link href="/" aria-label="TravelVias home" className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {navLink("/", "Home")}
          {navLink("/radio-plans", "Radio Plans")}
          <ServicesDropdown services={services} pathname={pathname} />
          {navLink("/support", "Support")}
          {navLink("/about", "About Us")}
          {navLink("/contact", "Contact Us")}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden xl:block">
            <CallButton className="min-h-12! px-5!">
              {site.phone.display}
            </CallButton>
          </div>
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.display}`}
            className="grid size-12 place-items-center rounded-xl bg-amber text-navy xl:hidden"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-12 place-items-center rounded-xl border border-line text-navy xl:hidden"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-white xl:hidden"
          >
            <nav
              aria-label="Mobile"
              className="shell flex min-h-full flex-col py-5"
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a"))
                  setMenuOpen(false);
              }}
            >
              <MobileLink href="/" label="Home" pathname={pathname} />
              <MobileLink
                href="/radio-plans"
                label="Radio Plans"
                pathname={pathname}
              />
              <MobileServices services={services} pathname={pathname} />
              <MobileLink href="/support" label="Support" pathname={pathname} />
              <MobileLink href="/about" label="About Us" pathname={pathname} />
              <MobileLink
                href="/contact"
                label="Contact Us"
                pathname={pathname}
              />
              <CallButton className="mt-8 w-full" />
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ServicesDropdown({
  services,
  pathname,
}: Props & { pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) =>
        event.pointerType === "mouse" && setOpen(false)
      }
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <Link
        href="/services"
        onClick={() => setOpen(false)}
        aria-current={pathname === "/services" ? "page" : undefined}
        className={`rounded-lg py-2.5 pr-1 pl-3.5 font-semibold transition-colors hover:text-royal ${
          pathname.startsWith("/services") ? "text-royal" : "text-ink"
        }`}
      >
        Services
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Show services"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((value) => !value)}
        className="grid size-9 place-items-center rounded-lg text-slate hover:text-royal"
      >
        <ChevronDown
          aria-hidden="true"
          className={`size-4.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id="services-menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full left-0 w-92 pt-3"
          >
            <ul className="rounded-2xl border border-line bg-white p-2 shadow-lift">
              {[
                ...services,
                { href: "/services", title: "View all services" },
              ].map((item) => (
                <li
                  key={item.href}
                  className="last:mt-2 last:border-t last:border-line last:pt-2"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="group flex items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-[0.95rem] font-semibold text-ink hover:bg-mist hover:text-royal aria-[current=page]:text-royal"
                  >
                    {item.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className="border-b border-line py-4 font-display text-2xl font-bold text-navy aria-[current=page]:text-royal"
    >
      {label}
    </Link>
  );
}

function MobileServices({ services, pathname }: Props & { pathname: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-services"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between py-4 font-display text-2xl font-bold text-navy"
      >
        Services
        <ChevronDown
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <ul id="mobile-services" hidden={!open} className="pb-4">
        {[{ href: "/services", title: "All services" }, ...services].map(
          (item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block border-l-2 border-line py-3 pl-4 font-medium text-ink aria-[current=page]:border-amber aria-[current=page]:text-royal"
              >
                {item.title}
              </Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
