import Image from "next/image";
import { ButtonLink, CallButton } from "./button";
import { Reveal } from "./reveal";

export function ContactCta({
  title = "Let’s get your radio talking again",
  text = "Call from your parked car, or send us the details and we will get back to you.",
  contactHref = "/contact",
}: {
  title?: string;
  text?: string;
  contactHref?: string;
}) {
  return (
    <section className="bg-white pb-18 lg:pb-28">
      <Reveal className="shell">
        <div className="on-dark relative isolate overflow-hidden rounded-3xl bg-[#1c2a3c] text-white">
          <Image
            src="/images/telephone.jpg"
            alt=""
            fill
            sizes="(min-width: 77rem) 73rem, 100vw"
            className="-z-10 object-cover object-[85%_60%] max-lg:opacity-25"
          />
          <div className="max-w-xl px-6 py-14 sm:px-10 lg:px-16 lg:py-22">
            <h2 className="title-2 max-w-[11ch]">{title}</h2>
            <p className="mt-5 max-w-[29ch] text-lg leading-relaxed text-white/85">
              {text}
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-start">
              <CallButton />
              <ButtonLink href={contactHref} variant="ghost">
                Send a request
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
