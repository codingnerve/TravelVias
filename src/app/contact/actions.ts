"use server";

import { readEnquiry, validateEnquiry, type EnquiryState } from "@/lib/enquiry";
import { services } from "@/lib/services";

export async function submitEnquiry(
  _previous: EnquiryState,
  data: FormData,
): Promise<EnquiryState> {
  const values = readEnquiry(data);

  // Hidden field was filled in, so this is a bot. Answer normally, send nothing.
  if (data.get("company-website"))
    return { status: "success", name: values.name };

  const errors = validateEnquiry(
    values,
    services.map((service) => service.slug),
  );
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[enquiry] ENQUIRY_WEBHOOK_URL is not set. The form shows success in development, but nothing was sent.",
      );
      return { status: "success", name: values.name };
    }
    console.error(
      "[enquiry] ENQUIRY_WEBHOOK_URL is not set. Enquiry not delivered.",
    );
    return { status: "failed" };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok)
      throw new Error(`Webhook responded with ${response.status}`);
    return { status: "success", name: values.name };
  } catch (error) {
    console.error("[enquiry] Delivery failed:", error);
    return { status: "failed" };
  }
}
