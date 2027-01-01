import { site } from "./site";

export type Faq = { question: string; answer: string };

export const generalFaqs: Faq[] = [
  {
    question: "Are you the satellite radio provider?",
    answer:
      "No. TravelVias is an independent assistance service. We are not SiriusXM and we are not affiliated with it or with any vehicle maker. You can also contact your radio provider directly at any time.",
  },
  {
    question: "What should I have ready when I call?",
    answer:
      "The year, make and model of your vehicle, the message on the radio screen if there is one, and your Radio ID if you can find it. If possible, call from the vehicle while it is parked outdoors.",
  },
  {
    question: "How do I find my Radio ID?",
    answer:
      "On many vehicles, switching to the satellite band and tuning to channel 0 shows the Radio ID on the screen. On others it sits in the audio settings menu. Our support page has the steps.",
  },
  {
    question: "Will there be a charge for your help?",
    answer: `${site.serviceFee || "A service fee may apply to your request."} We tell you the amount and ask for your agreement before any work begins. Subscription prices are set by the radio provider and are always separate. You can also contact your provider directly, often at no extra cost.`,
  },
  {
    question: "Can you guarantee my radio will work again?",
    answer:
      "No. Many problems come down to a signal, plan or setting that can be sorted out, but a faulty antenna or receiver needs a repair shop or dealer. If that looks likely, we will tell you.",
  },
];

export const supportFaqs: Faq[] = [
  {
    question:
      "My radio says “No Signal” or “Acquiring Signal”. What does it mean?",
    answer:
      "The radio cannot see the satellites clearly. Move the vehicle outdoors, away from garages, tall buildings and heavy trees, and give it a few minutes. If the message stays in open sky, the antenna or its cable may need checking.",
  },
  {
    question: "Why did my radio stop after the battery was replaced?",
    answer:
      "Losing power can reset the radio. It may need time outdoors to pick up the signal again, or a refresh signal from the provider. Some factory radios also ask for a security code, which your dealer or owner’s manual can help with.",
  },
  {
    question: "Can I move my subscription to a different car?",
    answer:
      "Often, yes. The new vehicle needs a compatible receiver, and the provider has to link your account to its Radio ID. Have the Radio ID from both vehicles ready.",
  },
  {
    question: "Do you need my account password?",
    answer:
      "No. Never share your account password with us or anyone else who calls you about your radio.",
  },
];

export type Testimonial = { quote: string; name: string; context: string };

/**
 * Add genuine feedback only, with the customer's permission. While this list is
 * empty the homepage explains our review policy instead.
 */
export const testimonials: Testimonial[] = [];
