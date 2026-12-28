/**
 * Business details live here, and each can be overridden with an environment
 * variable (see .env.example).
 */
export const site = {
  name: "TravelVias",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://travelvias.com",
  tagline: "Your Drive. Your Radio. Our Assistance.",
  description:
    "TravelVias is an independent satellite radio assistance service. Call for help with radio activation, signal problems, missing channels and subscription questions.",
  phone: {
    display: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "(888) 454-7779",
    href: `tel:${process.env.NEXT_PUBLIC_PHONE_E164 || "+18884547779"}`,
  },
  email: process.env.NEXT_PUBLIC_EMAIL || "support@travelvias.com",
  hours: process.env.NEXT_PUBLIC_HOURS || "",
  address: {
    street: "9901 Valley Ranch Pkwy E, Ste 1030",
    city: "Irving",
    state: "TX",
    zip: "75063",
  },
} as const;

export const independenceNotice =
  "TravelVias is an independent satellite radio assistance service. We are not a satellite radio provider or a vehicle manufacturer, and we are not affiliated with, endorsed by or authorized by SiriusXM or any other company. All trademarks belong to their owners.";
