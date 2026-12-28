export const enquiryFields = [
  "name",
  "email",
  "phone",
  "service",
  "message",
] as const;

export type EnquiryField = (typeof enquiryFields)[number];
export type EnquiryValues = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | { status: "invalid"; errors: EnquiryErrors }
  | { status: "failed" };

export function readEnquiry(data: FormData): EnquiryValues {
  const read = (field: EnquiryField) => {
    const value = data.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    service: read("service"),
    message: read("message"),
  };
}

/** Runs in the browser for quick feedback and again on the server. */
export function validateEnquiry(
  values: EnquiryValues,
  serviceValues: string[],
): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const digits = values.phone.replace(/\D/g, "");

  if (values.name.length < 2) errors.name = "Enter your full name.";
  else if (values.name.length > 100)
    errors.name = "Keep your name under 100 characters.";

  if (!values.email) errors.email = "Enter your email address.";
  else if (
    values.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)
  )
    errors.email = "Enter an email address like name@example.com.";

  if (!values.phone) errors.phone = "Enter a phone number we can reach you on.";
  else if (
    !/^[+\d][\d\s().-]*$/.test(values.phone) ||
    digits.length < 7 ||
    digits.length > 15
  )
    errors.phone = "Enter a valid phone number, including the area code.";

  if (!serviceValues.includes(values.service))
    errors.service = "Choose the service you need help with.";

  if (values.message.length < 10)
    errors.message = "Tell us a little more, at least 10 characters.";
  else if (values.message.length > 2000)
    errors.message = "Keep your message under 2,000 characters.";

  return errors;
}
