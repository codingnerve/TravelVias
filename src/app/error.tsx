"use client";

import { useEffect } from "react";
import { ButtonLink, buttonClass } from "@/components/button";
import { site } from "@/lib/site";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell py-24 lg:py-36">
      <h1 className="title-2 max-w-[18ch] text-navy">
        This page did not load properly
      </h1>
      <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-slate">
        Try again in a moment. If it keeps happening, call us on{" "}
        <a href={site.phone.href} className="font-bold text-royal underline">
          {site.phone.display}
        </a>{" "}
        and we will help you by phone.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => retry()}
          className={buttonClass("primary")}
        >
          Try again
        </button>
        <ButtonLink href="/" variant="outline">
          Go to the homepage
        </ButtonLink>
      </div>
    </section>
  );
}
