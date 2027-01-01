import {
  IdCard,
  ListMusic,
  Power,
  Signal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Faq } from "./content";

export type Service = {
  slug: string;
  title: string;
  /** Short label for menus and footers. */
  label: string;
  summary: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  heroTitle: string;
  heroText: string;
  detailTitle: string;
  details: string[];
  helpWith: string[];
  benefits: { title: string; text: string }[];
  haveReady: string[];
  goodToKnow: string;
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "radio-activation",
    title: "Radio Activation Assistance",
    label: "Radio activation",
    summary:
      "New car, used car or a radio that has been quiet for years. Get help preparing for activation by your radio provider.",
    icon: Power,
    image: "/images/radio-orange.jpg",
    imageAlt: "Close-up of a car radio with a glowing orange display",
    heroTitle: "Get ready to activate your satellite radio",
    heroText:
      "Only your radio provider can activate a subscription. We are independent, and we help you find what you need and explain each step.",
    detailTitle: "Activation starts with one number",
    details: [
      "Every satellite receiver has its own Radio ID. The provider uses it to send the right channels to the right vehicle, so finding it is the first job. We help you locate it on your screen, in the settings menu or on the receiver itself.",
      "From there, we talk through whether your vehicle has a compatible receiver, which type of plan suits you and how to get the activation signal through. Most of the work happens while you sit in the car with the radio on.",
    ],
    helpWith: [
      "Finding your Radio ID",
      "Checking whether a vehicle has a satellite receiver",
      "Starting service in a new or pre-owned car",
      "Restarting a radio after a long break",
      "Getting ready to receive the activation signal",
    ],
    benefits: [
      {
        title: "No menu hunting",
        text: "We help you find the right screen for your vehicle, even without the manual to hand.",
      },
      {
        title: "Know before you subscribe",
        text: "Check that your radio is compatible before you pay a provider for a plan.",
      },
      {
        title: "Someone on the line",
        text: "Stay on the phone while you try each step, and tell us what the radio does.",
      },
    ],
    haveReady: [
      "Year, make and model of the vehicle",
      "Your Radio ID, if you have found it",
      "Whether the car is new to you",
      "A parking spot with a clear view of the sky",
    ],
    goodToKnow:
      "Activation is completed by the satellite radio provider. The time it takes depends on its systems and on your signal.",
    faqs: [
      {
        question: "Does my car have satellite radio?",
        answer:
          "Look for an SXM, SAT or XM option among your radio sources. Some cars have the button but no receiver installed, so it is worth checking the Radio ID as well.",
      },
      {
        question: "How long does activation take?",
        answer:
          "It is often a matter of minutes once the provider sends the signal, as long as the radio is on and the vehicle is outdoors. Some radios take longer.",
      },
      {
        question: "I bought a used car. Can I use its radio?",
        answer:
          "Usually, if the receiver works. The previous owner’s plan does not come with the car, so the radio needs to be linked to an account of your own.",
      },
    ],
  },
  {
    slug: "signal-reception",
    title: "Signal and Reception Help",
    label: "Signal and reception",
    summary:
      "Audio cutting out, or a screen stuck on “Acquiring Signal”? Work out whether it is the sky, the antenna or the radio.",
    icon: Signal,
    image: "/images/forest-drive.jpg",
    imageAlt: "View over a car radio display to a wet road through dark forest",
    heroTitle: "Find out why the signal keeps dropping",
    heroText:
      "Satellite radio needs a clear line to the sky. We help you tell a passing obstruction from a problem that needs attention.",
    detailTitle: "First, rule out the sky above you",
    details: [
      "Tunnels, parking garages, tall buildings and thick tree cover can all interrupt satellite radio. A short dropout under a bridge is normal. A dropout in an open parking lot is not.",
      "We go through where and when it happens, then look at the usual causes in order: location, antenna, cable, receiver. That way you do not pay for a new part when the fix was a different parking spot.",
    ],
    helpWith: [
      "“No Signal” and “Acquiring Signal” messages",
      "Audio that cuts in and out",
      "“Check Antenna” warnings",
      "Reception that changed after roof or windshield work",
      "Placing the antenna on a portable or add-on receiver",
    ],
    benefits: [
      {
        title: "Causes in the right order",
        text: "Start with the simple checks before anyone reaches for a toolbox.",
      },
      {
        title: "Useful notes for a repair",
        text: "If it does need a shop, you will know what to tell them.",
      },
      {
        title: "Clear expectations",
        text: "Learn which dropouts are normal, so you know when to stop worrying.",
      },
    ],
    haveReady: [
      "The exact message on the screen",
      "Where the signal drops most often",
      "Any recent bodywork, wash or battery change",
      "The location of the roof antenna",
    ],
    goodToKnow:
      "We cannot repair hardware over the phone. A damaged antenna, cable or receiver needs a dealer or car audio shop.",
    faqs: [
      {
        question: "Does bad weather affect satellite radio?",
        answer:
          "Ordinary rain and cloud rarely matter. Heavy storms can cause short interruptions, and packed snow or ice over the antenna can block the signal until it is cleared.",
      },
      {
        question: "Where is my antenna?",
        answer:
          "On most vehicles it is the small fin or puck on the roof. Some cars place it on the trunk lid or inside a mirror housing. Your owner’s manual will show the location.",
      },
      {
        question: "FM works, but satellite does not. Why?",
        answer:
          "They use different antennas and signals, so one can fail without the other. It also points to a possible subscription issue, which is quick to check.",
      },
    ],
  },
  {
    slug: "missing-channels",
    title: "Missing Channel Help",
    label: "Missing channels",
    summary:
      "A favorite station has gone, or only a few channels play. Find out whether it moved, changed or needs a refresh.",
    icon: ListMusic,
    image: "/images/tuner-dial.jpg",
    imageAlt: "Vintage radio tuner dial glowing in a dark dashboard",
    heroTitle: "Track down the channels you lost",
    heroText:
      "Channels move, get renamed or sit outside a plan. We help you work out which it is and what to do next.",
    detailTitle: "A missing channel usually has a simple reason",
    details: [
      "Providers update their line-ups, and different radios and plans receive different channels. A station that disappears may have a new number, a new name or a place in another package.",
      "If most of your channels have gone and only a preview plays, the radio may have missed an update from the satellite, or the plan may have ended. We help you tell the two apart and explain how a signal refresh works.",
    ],
    helpWith: [
      "A favorite channel that has disappeared",
      "Radios that only play a preview channel",
      "“Channel Unavailable” or “Not Subscribed” messages",
      "Fewer channels than you expected",
      "Channels that work in one car and not another",
    ],
    benefits: [
      {
        title: "The actual reason",
        text: "Know whether it is the line-up, the plan or the radio before you change anything.",
      },
      {
        title: "Refresh, explained",
        text: "Learn when a signal refresh is likely to help and how to be ready for it.",
      },
      {
        title: "No needless upgrade",
        text: "Check what your current plan includes before paying for a bigger one.",
      },
    ],
    haveReady: [
      "Name or number of the missing channel",
      "What the radio shows when you tune to it",
      "The name of your current plan",
      "When it last worked",
    ],
    goodToKnow:
      "Channel line-ups are decided by the satellite radio provider and can change without notice. We cannot add or restore a channel ourselves.",
    faqs: [
      {
        question: "What is a signal refresh?",
        answer:
          "It is a message the provider sends by satellite telling your radio which channels it may play. It can help after an activation, renewal or battery change.",
      },
      {
        question: "Why do I only hear one channel?",
        answer:
          "That is often a preview channel, which plays on radios without an active plan. It can also mean the radio missed its last update.",
      },
      {
        question: "Can I hear blacked-out sports broadcasts?",
        answer:
          "Broadcast rights decide which games air and where. Your provider’s schedule is the best place to check a particular game.",
      },
    ],
  },
  {
    slug: "subscription-help",
    title: "Subscription Assistance",
    label: "Subscription questions",
    summary:
      "Trials, renewals, plan changes and moving service between cars, explained before you agree to anything.",
    icon: IdCard,
    image: "/images/tuning.jpg",
    imageAlt:
      "Driver reaching past the steering wheel towards a car radio screen",
    heroTitle: "Understand your radio subscription",
    heroText:
      "What happens when a trial ends? Which plan do you really need? We explain your options. Your radio provider handles the account, billing and any changes.",
    detailTitle: "Know what you are paying for",
    details: [
      "Radio subscriptions can include promotional prices, automatic renewals and separate fees. None of that is a problem when you know about it in advance.",
      "We help you read your plan, understand the renewal date and compare it with how you actually listen. If canceling or going direct to the provider is the sensible option, we will say so.",
    ],
    helpWith: [
      "What to expect when a trial period ends",
      "Renewal dates and automatic billing",
      "Comparing plan types for the way you listen",
      "Moving service to another vehicle",
      "Preparing for a call to cancel or change a plan",
    ],
    benefits: [
      {
        title: "No surprise renewal",
        text: "Learn where to find your renewal date and what the regular price will be.",
      },
      {
        title: "A plan that fits",
        text: "Pay for the channels you listen to, and skip the ones you do not.",
      },
      {
        title: "Ready for the call",
        text: "Know what to ask your provider and what to have in front of you.",
      },
    ],
    haveReady: [
      "Your plan name or latest bill",
      "Renewal or trial end date, if known",
      "Radio ID for each vehicle",
      "The channels you listen to most",
    ],
    goodToKnow:
      "Prices, promotions, billing and refunds are controlled by the satellite radio provider. Never send card numbers or passwords through this website.",
    faqs: [
      {
        question: "Will my trial turn into a paid plan?",
        answer:
          "It depends on how it was set up. Some trials simply end, while others renew if a card is on file. Check the offer terms or ask the provider to confirm.",
      },
      {
        question: "Can you cancel my subscription for me?",
        answer:
          "Your account belongs to you, so the request normally has to come from you. We can explain what to expect and help you prepare.",
      },
      {
        question: "Can I use one plan in two cars?",
        answer:
          "In most cases each receiver needs its own subscription. Providers may offer a lower price for additional radios, so it is worth asking.",
      },
    ],
  },
  {
    slug: "radio-troubleshooting",
    title: "Radio Troubleshooting",
    label: "Troubleshooting",
    summary:
      "No sound, a blank screen or a message you have never seen. Start here when the problem does not fit a category.",
    icon: Wrench,
    image: "/images/stereo-night.jpg",
    imageAlt: "Car stereo controls lit in blue at night",
    heroTitle: "When the radio just is not right",
    heroText:
      "Describe what you see and hear. We help you narrow it down with simple checks you can do from the driver’s seat.",
    detailTitle: "Describe it in your own words",
    details: [
      "You do not need to know the name of the part. “It went quiet after the car was serviced” is a perfectly good place to begin.",
      "We ask a few questions, suggest safe checks and listen to what changes. By the end you should know whether it is a setting, a subscription matter or something a technician needs to see.",
    ],
    helpWith: [
      "No sound from the satellite band",
      "A blank or frozen radio screen",
      "Messages you do not recognize",
      "Trouble after a battery change or service visit",
      "Portable and plug-in satellite receivers",
    ],
    benefits: [
      {
        title: "Simple, safe checks",
        text: "Nothing that involves removing panels or working on wiring.",
      },
      {
        title: "Your words are enough",
        text: "Tell us what happened. We will do the translating.",
      },
      {
        title: "An honest stopping point",
        text: "When it needs a professional, we say so instead of keeping you on the line.",
      },
    ],
    haveReady: [
      "What the radio is doing right now",
      "When the problem started",
      "Any recent work on the vehicle",
      "Year, make and model",
    ],
    goodToKnow:
      "Only try these steps while parked. If your vehicle is under warranty, ask your dealer before having the radio repaired elsewhere.",
    faqs: [
      {
        question: "Should I reset my radio?",
        answer:
          "A restart is usually safe, but a full factory reset can erase presets, paired phones and settings. Try the simple checks first.",
      },
      {
        question: "Do you repair radios?",
        answer:
          "No. We help you identify the likely cause by phone. Repairs are done by dealers and car audio shops.",
      },
      {
        question: "Which vehicles can you help with?",
        answer:
          "You can ask about any make or model. Menus and buttons vary, so the year and trim level help us give you better directions.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

/** Plain data that is safe to hand to client components. */
export const serviceLinks = services.map(({ slug, title, label }) => ({
  slug,
  title,
  label,
  href: `/services/${slug}`,
}));

export type ServiceLink = (typeof serviceLinks)[number];
