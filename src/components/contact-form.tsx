"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { submitEnquiry } from "@/app/contact/actions";
import {
  enquiryFields,
  readEnquiry,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryState,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { buttonClass } from "./button";

type Option = { value: string; label: string };
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const initialState: EnquiryState = { status: "idle" };

const control =
  "w-full rounded-xl border border-[#8496a8] bg-white px-4 py-3 text-base text-ink transition-colors hover:border-navy focus:border-royal focus:outline-3 focus:outline-royal/25 aria-invalid:border-danger";

export function ContactForm({
  options,
  defaultService = "",
}: {
  options: Option[];
  defaultService?: string;
}) {
  const [attempt, setAttempt] = useState(0);
  return (
    <EnquiryForm
      key={attempt}
      options={options}
      defaultService={defaultService}
      onReset={() => setAttempt((value) => value + 1)}
    />
  );
}

function EnquiryForm({
  options,
  defaultService,
  onReset,
}: {
  options: Option[];
  defaultService: string;
  onReset: () => void;
}) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState);
  // Undefined until the browser has validated, so server errors can show first.
  const [clientErrors, setClientErrors] = useState<EnquiryErrors>();
  const successRef = useRef<HTMLDivElement>(null);
  const serviceValues = options.map((option) => option.value);

  const errors =
    clientErrors ?? (state.status === "invalid" ? state.errors : {});

  useEffect(() => {
    if (state.status !== "success") return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ block: "center" });
  }, [state]);

  function check(form: HTMLFormElement) {
    return validateEnquiry(readEnquiry(new FormData(form)), serviceValues);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Dispatching manually keeps what the visitor typed if sending fails.
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const found = check(form);
    const firstInvalid = enquiryFields.find((field) => found[field]);
    if (firstInvalid) {
      setClientErrors(found);
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setClientErrors(undefined);
    startTransition(() => action(new FormData(form)));
  }

  /** On blur, check a field once it has content; clear errors as they are fixed. */
  function recheck(field: EnquiryField, control: Control) {
    if (!control.form || (!control.value.trim() && !errors[field])) return;
    const message = check(control.form)[field];
    if (message !== errors[field])
      setClientErrors({ ...errors, [field]: message });
  }

  const fieldProps = (field: EnquiryField) => ({
    id: field,
    name: field,
    required: true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onBlur: (event: { currentTarget: Control }) =>
      recheck(field, event.currentTarget),
    onChange: (event: { currentTarget: Control }) => {
      if (errors[field]) recheck(field, event.currentTarget);
    },
  });

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-96 flex-col items-start justify-center outline-none"
      >
        <CircleCheck
          className="size-14 text-royal"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-navy">
          Thank you, {state.name}. Your request has been sent.
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-slate">
          We will reply using the contact details you gave us. If you are with
          your vehicle now, calling is the quickest way to get help.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.phone.href} className={buttonClass("accent")}>
            Call {site.phone.display}
          </a>
          <button
            type="button"
            onClick={onReset}
            className={buttonClass("outline")}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={handleSubmit} noValidate>
      <h2 className="text-3xl font-extrabold tracking-tight text-navy">
        Send a request
      </h2>
      <p className="mt-2 text-slate">All fields are required.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Full name" field="name" error={errors.name}>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            maxLength={100}
            className={control}
          />
        </Field>
        <Field label="Email address" field="email" error={errors.email}>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            maxLength={254}
            className={control}
          />
        </Field>
        <Field label="Phone number" field="phone" error={errors.phone}>
          <input
            {...fieldProps("phone")}
            type="tel"
            autoComplete="tel"
            maxLength={30}
            className={control}
          />
        </Field>
        <Field label="Service type" field="service" error={errors.service}>
          <select
            {...fieldProps("service")}
            defaultValue={defaultService}
            className={`${control} h-[3.125rem]`}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message" field="message" error={errors.message}>
            <textarea
              {...fieldProps("message")}
              rows={6}
              maxLength={2000}
              className={`${control} resize-y`}
            />
          </Field>
          <p className="mt-2 text-sm text-slate">
            Your vehicle’s year, make and model help. Please leave out card
            numbers and passwords.
          </p>
        </div>
      </div>

      {/* Honeypot: people never see this field, simple bots fill it in. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company-website">Leave this field empty</label>
        <input
          id="company-website"
          name="company-website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div role="alert">
        {state.status === "failed" && !pending && (
          <p className="mt-6 flex gap-3 rounded-xl border border-danger/30 bg-danger/5 p-4 text-danger">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <span>
              Your request could not be sent. Please try again, call{" "}
              <a href={site.phone.href} className="font-bold underline">
                {site.phone.display}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${site.email}`} className="font-bold underline">
                {site.email}
              </a>
              .
            </span>
          </p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={pending}
        className={buttonClass("primary", "mt-8 w-full sm:w-auto")}
      >
        {pending ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            Sending your request
          </>
        ) : (
          <>
            <Send className="size-4.5" aria-hidden="true" />
            Send request
          </>
        )}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-slate">
        We use these details to respond to your request. Read our{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-royal underline underline-offset-4"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  field,
  error,
  children,
}: {
  label: string;
  field: EnquiryField;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={field} className="mb-2 block font-bold text-navy">
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${field}-error`}
          className="mt-2 flex items-center gap-1.5 text-sm font-medium text-danger"
        >
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
