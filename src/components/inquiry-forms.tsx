"use client";

import { FormEvent, useState } from "react";

const buttonClass =
  "inline-flex min-h-10 items-center justify-center rounded bg-[#b38a44] px-3.5 text-xs font-semibold uppercase leading-[19.8px] tracking-[0.3px] text-[#071522] transition-colors duration-300 ease-in-out hover:bg-[#d3b67d]";

function Field({
  label,
  children,
  tone,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  tone: "light" | "dark";
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span
        className={`text-[11px] font-semibold uppercase leading-[18.15px] tracking-[0.44px] ${
          tone === "light" ? "text-[#1e211f]/55" : "text-[#aac0c8]"
        }`}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

const controlClass =
  "h-11 w-full min-w-0 rounded bg-white px-3 text-[15px] text-[#1e211f] outline-none focus-visible:ring-2 focus-visible:ring-[#b38a44]";

const areaClass =
  "min-h-[88px] w-full min-w-0 resize-none rounded bg-white px-3 py-2.5 text-[15px] text-[#1e211f] outline-none focus-visible:ring-2 focus-visible:ring-[#b38a44]";

const reasons = [
  "Available rental",
  "Leasing question",
  "Current resident",
  "Maintenance request",
  "Other",
];

export function ContactForm({
  defaultReason = "",
  tone = "dark",
}: {
  defaultReason?: string;
  tone?: "light" | "dark";
}) {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company_website") || "").trim()) return;

    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          property: data.get("property"),
          reason: data.get("reason"),
          message: data.get("message"),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setError(result.error || "The message could not be sent. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("The message could not be sent. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <p
        className={`font-mono text-[15px] leading-[24.75px] ${tone === "light" ? "text-[#1e211f]" : "text-[#aac0c8]"}`}
        role="status"
      >
        Thank you. Your message has been received, and a member of our team will respond as soon as possible.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 [&>*]:min-w-0">
        <Field label="Full Name (required)" tone={tone}>
          <input name="name" required autoComplete="name" className={controlClass} />
        </Field>
        <Field label="Email Address (required)" tone={tone}>
          <input name="email" type="email" required autoComplete="email" className={controlClass} />
        </Field>
        <Field label="Phone Number (optional)" tone={tone}>
          <input name="phone" type="tel" autoComplete="tel" className={controlClass} />
        </Field>
        <Field label="Property of interest" tone={tone}>
          <input name="property" className={controlClass} />
        </Field>
        <Field label="Reason for Contact" tone={tone} className="sm:col-span-2">
          <select name="reason" defaultValue={defaultReason} className={controlClass}>
            <option value="" className="text-[#071522]">
              Select a reason
            </option>
            {reasons.map((reason) => (
              <option key={reason} value={reason} className="text-[#071522]">
                {reason}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message (required)" tone={tone}>
            <textarea name="message" required rows={3} className={areaClass} />
          </Field>
        </div>
      </div>
      {error ? (
        <p className={`font-mono text-[15px] leading-[24.75px] ${tone === "light" ? "text-[#9b2c2c]" : "text-[#f0c7c7]"}`} role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className={`${buttonClass} self-start`} disabled={pending}>
        {pending ? "Sending" : "Send Message"}
      </button>
    </form>
  );
}
