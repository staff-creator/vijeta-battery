"use client";

import { track } from "@/lib/track";
import { useMemo, useState } from "react";
import Link from "next/link";
import { button, textLink } from "@/components/page/kit";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { enquiryTypes } from "@/lib/site";

type Values = {
  name: string;
  phone: string;
  city: string;
  email: string;
  type: string;
  message: string;
  company: string;
};

const initial: Values = {
  name: "",
  phone: "",
  city: "",
  email: "",
  type: "",
  message: "",
  company: "",
};

function validate(values: Values) {
  const errors: Partial<Record<keyof Values, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";

  const digits = values.phone.replace(/\D/g, "");
  const validPhone =
    (digits.length === 10 && /^[6-9]/.test(digits)) ||
    (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2)));
  if (!validPhone) errors.phone = "Enter a valid 10-digit mobile number.";

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "That email doesn’t look right.";
  }
  if (!values.type) errors.type = "Choose what you’re looking for.";
  return errors;
}

export function EnquiryForm({ defaultType }: { defaultType?: string }) {
  const [values, setValues] = useState<Values>({ ...initial, type: defaultType ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [reference, setReference] = useState("");
  const [serverError, setServerError] = useState("");

  const dealer = values.type === "Dealership";

  const set = (key: keyof Values, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const whatsappHref = useMemo(() => {
    const lines = [
      values.type === "Dealership" ? "Hi Vijeta Batteries, I'd like to become a dealer." : "Hi Vijeta Batteries, I'd like to enquire.",
      values.name && `Name: ${values.name}`,
      values.phone && `Phone: ${values.phone}`,
      values.city && `City: ${values.city}`,
      values.type && `Looking for: ${values.type}`,
      values.message && `Message: ${values.message}`,
    ].filter(Boolean);
    return `https://wa.me/919425074551?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [values]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    setStatus("sending");
    setServerError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        error?: string;
        fields?: Partial<Record<keyof Values, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.fields) setErrors(data.fields);
        setServerError(
          data.error === "rate_limited"
            ? "Too many attempts from this connection. Please call or WhatsApp us instead."
            : data.error === "delivery_unavailable"
              ? "We couldn’t send this. Please call or WhatsApp us instead, so we don’t miss you."
              : "That didn’t go through. Try again, or message us on WhatsApp.",
        );
        setStatus("error");
        return;
      }

      setReference(data.reference ?? "");
      setStatus("success");
      track("generate_lead");
    } catch {
      setServerError("That didn’t go through. Try again, or message us on WhatsApp.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="relative rounded-[12px] border border-ink/15 bg-paper p-5 text-ink sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-royal/25 bg-royal/5 text-royal">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path
              d="m5 12.5 4.2 4.3L19 6.8"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="mt-6 font-grotesk text-[1.9rem] font-semibold tracking-tight">
          We have your enquiry
        </h3>
        <p className="mt-3 max-w-[36ch] text-[1rem] leading-relaxed text-ink/75">
          Thank you, {values.name.split(" ")[0] || "there"}. Our team will get back to you
          on {values.phone || "the number you gave"}.
        </p>
        {reference && (
          <p className="mt-5 inline-flex items-center gap-2 border border-line bg-paper px-3 py-2 eyebrow text-ink/75">
            Reference
            <span className="text-royal">{reference}</span>
          </p>
        )}

        <div className="mt-7 border-t border-line pt-5">
          <p className="text-[1.0625rem] leading-relaxed text-ink/75">
            {dealer
              ? "Our team will call you about your area, prices and stock."
              : "Our team will call you to confirm the right battery and your nearest dealer."}{" "}
            If it&apos;s urgent, WhatsApp is faster.
          </p>
          <Link href="/products" className={`${textLink} mt-2 text-royal`}>
            See our products
          </Link>
        </div>

        <div className="mt-7 flex flex-col gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setValues({ ...initial, type: defaultType ?? "" });
              setReference("");
            }}
            className="text-[1rem] font-medium text-ink/75 underline-offset-4 hover:text-ink hover:underline"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-[12px] border border-ink/15 bg-paper p-5 text-ink sm:p-8">

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.75rem] font-bold leading-none sm:text-[2.25rem]">
            Send us the details
          </h3>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-6" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="eyebrow mb-2 block text-ink/75">
              Name <span className="text-royal">*</span>
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="field"
              placeholder="Your full name"
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-[1rem] text-alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="eyebrow mb-2 block text-ink/75">
              Mobile <span className="text-royal">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className="field"
              placeholder="+91 00000 00000"
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1.5 text-[1rem] text-alert">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="city" className="eyebrow mb-2 block text-ink/75">
              City
            </label>
            <input
              id="city"
              name="city"
              autoComplete="address-level2"
              value={values.city}
              onChange={(e) => set("city", e.target.value)}
              className="field"
              placeholder="Where are you?"
            />
          </div>

          <div>
            <label htmlFor="email" className="eyebrow mb-2 block text-ink/75">
              Email <span className="font-sans text-[1rem] normal-case tracking-normal text-ink/75">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="field"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-[1rem] text-alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="type" className="eyebrow mb-2 block text-ink/75">
            Looking for <span className="text-royal">*</span>
          </label>
          <div className="relative">
            <select
              id="type"
              name="type"
              value={values.type}
              onChange={(e) => set("type", e.target.value)}
              aria-invalid={Boolean(errors.type)}
              aria-describedby={errors.type ? "type-error" : undefined}
              className={`field appearance-none pr-10 ${values.type ? "text-ink" : "text-ink/60"}`}
            >
              <option value="" disabled>
                Choose a battery or enquiry type
              </option>
              {enquiryTypes.map((type) => (
                <option key={type} value={type} className="text-ink">
                  {type}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-ink/75"
              fill="none"
            >
              <path d="m2 4.5 4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </div>
          {errors.type && (
            <p id="type-error" className="mt-1.5 text-[1rem] text-alert">
              {errors.type}
            </p>
          )}
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <label htmlFor="message" className="eyebrow text-ink/75">
              {dealer ? "About your shop" : "Vehicle or message"}
            </label>
          </div>
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={1200}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            className="field min-h-[7rem] resize-y"
            placeholder={dealer ? "What kind of shop is it, what do you sell now, and roughly how many batteries a month?" : "Vehicle and model, what you want to run at home, or anything else we should know."}
          />
        </div>

        {/* honeypot */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
          />
        </div>

        {status === "error" && serverError && (
          <p
            role="alert"
            className="mt-5 border border-alert/25 bg-alert/10 px-3.5 py-3 text-[1rem] leading-relaxed text-alert"
          >
            {serverError}
          </p>
        )}
        {status === "error" && serverError && (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${button} mt-3 w-full gap-3 bg-sun text-night`}>
            <WhatsAppIcon className="h-6 w-6" />
            Send it on WhatsApp
          </a>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${button} mt-5 w-full gap-3 bg-sun text-night disabled:cursor-not-allowed disabled:opacity-70`}
        >
          {status === "sending" ? (
            <>
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-night/30 border-t-night"
              />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
            </>
          )}
        </button>

        <p className="mt-3 text-center text-[1rem] leading-relaxed text-ink/75">
          We use these details only to answer your enquiry. No mailing list.
        </p>
      </form>
    </div>
  );
}
