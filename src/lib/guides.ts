export type Guide = {
  id: string;
  title: string;
  intro: string;
  steps: string[];
  ifNot: string;
};

export const guides: Guide[] = [
  {
    id: "find-radio-id",
    title: "Find your Radio ID",
    intro: "You will need this number for almost any request about your radio.",
    steps: [
      "Park, switch the ignition on and choose the satellite band (SXM, SAT or XM).",
      "Tune to channel 0. Many radios show the Radio ID on the screen.",
      "If nothing appears, look in the audio or satellite settings menu.",
      "Write the ID down exactly as shown. A photo of the screen works well.",
    ],
    ifNot:
      "Portable receivers often have the ID on a label underneath or on the original box.",
  },
  {
    id: "refresh-signal",
    title: "Get ready for a signal refresh",
    intro:
      "A refresh comes from your radio provider and can bring back channels after an activation, renewal or battery change.",
    steps: [
      "Park outdoors with a clear view of the sky, away from garages and tall buildings.",
      "Turn the radio on and tune to the satellite band. Leave it on.",
      "Request the refresh from your provider using your Radio ID. Call us if you would like help with this step.",
      "Give it several minutes before you change channels or switch the car off.",
    ],
    ifNot:
      "If nothing changes, the plan may have ended or the radio may not be receiving at all. We can help you check which.",
  },
  {
    id: "no-signal",
    title: "Clear a “No Signal” message",
    intro:
      "Work through these in order. The first one solves it surprisingly often.",
    steps: [
      "Move the vehicle into open sky and wait a few minutes.",
      "Look at the roof antenna. Clear away snow, ice, leaves or cargo.",
      "Switch the radio off, turn the ignition off, wait a minute and start again.",
      "Note the exact wording if the message comes back.",
    ],
    ifNot:
      "A “Check Antenna” message usually points to the antenna or its cable, which a dealer or car audio shop can test.",
  },
  {
    id: "check-billing",
    title: "Check a charge or renewal",
    intro:
      "Your radio provider handles billing, so its records are the ones that count.",
    steps: [
      "Find the company name, date and amount on your card statement.",
      "Look for your plan name and renewal date in the provider’s emails or online account.",
      "Compare the price with the offer you signed up for. Promotions often end on a set date.",
      "Contact the provider to dispute, change or cancel. We can help you prepare for that call.",
    ],
    ifNot:
      "If you do not recognize a charge at all, contact your card issuer straight away.",
  },
];
