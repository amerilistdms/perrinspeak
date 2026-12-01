"use client";

import { FormEvent, PointerEvent, useEffect, useRef, useState } from "react";

function drawnSignature(value: string) {
  try {
    const points = JSON.parse(value) as unknown;
    return Array.isArray(points) && points.filter((point) => point !== -1).length >= 20;
  } catch {
    return false;
  }
}

const buttonClass =
  "inline-flex min-h-10 w-fit items-center justify-center self-start rounded bg-[#b38a44] px-3.5 text-xs font-semibold uppercase leading-[19.8px] tracking-[0.3px] text-[#071522] transition-colors duration-300 ease-in-out hover:bg-[#d3b67d]";

const controlClass =
  "h-11 w-full min-w-0 rounded bg-white px-3 text-[15px] text-[#1e211f] outline-none focus-visible:ring-2 focus-visible:ring-[#b38a44]";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[11px] font-semibold uppercase leading-[18.15px] tracking-[0.44px] text-[#1e211f]/55">
        {label}
      </span>
      {children}
    </label>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-lg font-semibold tracking-[-0.03em] text-[#071522]">
        {number}. {title}
      </h3>
      {children}
    </div>
  );
}

function SignaturePad() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const drawing = useRef(false);
  const points = useRef<number[]>([]);

  function paint() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#1e211f";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    let open = false;
    for (let index = 0; index < points.current.length; ) {
      if (points.current[index] === -1) {
        open = false;
        index += 1;
        continue;
      }
      const x = (points.current[index] / 400) * width;
      const y = (points.current[index + 1] / 80) * height;
      if (!open) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      open = true;
      index += 2;
    }
    ctx.stroke();
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fit = () => {
      const ratio = window.devicePixelRatio || 1;
      const bounds = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(bounds.width * ratio));
      canvas.height = Math.max(1, Math.round(bounds.height * ratio));
      paint();
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function remember() {
    if (inputRef.current) inputRef.current.value = JSON.stringify(points.current);
    paint();
  }

  function pointFrom(event: PointerEvent<HTMLCanvasElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.round(((event.clientX - bounds.left) / bounds.width) * 400);
    const y = Math.round(((event.clientY - bounds.top) / bounds.height) * 80);
    return [Math.max(0, Math.min(400, x)), Math.max(0, Math.min(80, y))];
  }

  function start(event: PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    if (points.current.length) points.current.push(-1);
    const [x, y] = pointFrom(event);
    points.current.push(x, y);
    remember();
  }

  function move(event: PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const [x, y] = pointFrom(event);
    points.current.push(x, y);
    remember();
  }

  function stop() {
    drawing.current = false;
  }

  function clear() {
    points.current = [];
    remember();
  }

  return (
    <div className="flex flex-col gap-2">
      <canvas
        ref={canvasRef}
        aria-label="Applicant signature"
        className="h-32 w-full touch-none rounded bg-white"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
      <input ref={inputRef} name="signature" required className="hidden" />
      <button type="button" onClick={clear} className="w-fit text-[11px] font-semibold uppercase tracking-[0.44px] text-[#b38a44]">
        Clear signature
      </button>
    </div>
  );
}

function Choice({
  type,
  name,
  value,
  label,
  required = false,
}: {
  type: "checkbox" | "radio";
  name: string;
  value: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-[15px] text-[#1e211f]">
      <input type={type} name={name} value={value} required={required} className="accent-[#b38a44]" />
      {label}
    </label>
  );
}

export function RentalApplicationForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company_website") || "").trim()) return;

    const payload: Record<string, string | string[]> = {};
    for (const [key, value] of data.entries()) {
      if (typeof value !== "string" || key === "incomeSources") continue;
      payload[key] = value;
    }
    payload.incomeSources = data.getAll("incomeSources").filter((value): value is string => typeof value === "string");

    if (!data.get("consent")) {
      setError("Acknowledgment is required.");
      return;
    }
    if (!drawnSignature(String(data.get("signature") || ""))) {
      setError("Please sign in the signature box.");
      return;
    }
    if (!String(data.get("signedOn") || "").trim()) {
      setError("The signature date is required.");
      return;
    }

    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setError(result.error || "The application could not be sent. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("The application could not be sent. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <p className="font-mono text-[15px] leading-[24.75px] text-[#1e211f]" role="status">
        Thank you. Your rental application has been received. A member of our team will follow up. Do not send Social Security numbers, bank account numbers, identity documents, or other sensitive records by email.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <p className="font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
        Complete one application per adult applicant. Do not email Social Security numbers, bank account numbers, identity documents, or other sensitive records. Secure verification instructions will be provided separately if needed.
      </p>
      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <Section number="1" title="Property and move in details">
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Property address / unit *" className="sm:col-span-2">
            <input name="propertyAddress" required className={controlClass} />
          </Field>
          <Field label="Desired move in date *">
            <input name="moveInDate" type="date" required className={controlClass} />
          </Field>
          <Field label="Proposed monthly rent (if known)">
            <input name="proposedRent" className={controlClass} />
          </Field>
        </div>
      </Section>

      <Section number="2" title="Applicant information">
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Full legal name *" className="sm:col-span-2">
            <input name="fullName" required autoComplete="name" className={controlClass} />
          </Field>
          <Field label="Preferred contact phone *">
            <input name="phone" type="tel" required autoComplete="tel" className={controlClass} />
          </Field>
          <Field label="Email address *">
            <input name="email" type="email" required autoComplete="email" className={controlClass} />
          </Field>
          <Field label="Current residential address *" className="sm:col-span-2">
            <input name="currentAddress" required autoComplete="street-address" className={controlClass} />
          </Field>
          <Field label="City / State / ZIP *">
            <input name="currentCity" required autoComplete="address-level2" className={controlClass} />
          </Field>
          <Field label="Length of time at current address">
            <input name="timeAtAddress" className={controlClass} />
          </Field>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.44px] text-[#1e211f]/55">
            Preferred contact method
          </p>
          <div className="flex flex-wrap gap-4">
            <Choice type="radio" name="contactMethod" value="Email" label="Email" />
            <Choice type="radio" name="contactMethod" value="Phone" label="Phone" />
            <Choice type="radio" name="contactMethod" value="Text" label="Text" />
          </div>
        </div>
      </Section>

      <Section number="3" title="Household and occupancy">
        <Field label="Total number of intended occupants (including applicant) *">
          <input name="occupantCount" inputMode="numeric" required className={controlClass} />
        </Field>
        <p className="font-mono text-[13px] leading-[21px] text-[#1e211f]">
          List additional intended occupants and their relationship to the applicant. Do not provide ages or birth dates of children.
        </p>
        <div className="grid gap-5">
          <Field label="Occupant 1">
            <input name="occupant1" className={controlClass} />
          </Field>
          <Field label="Occupant 2">
            <input name="occupant2" className={controlClass} />
          </Field>
          <Field label="Occupant 3">
            <input name="occupant3" className={controlClass} />
          </Field>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.44px] text-[#1e211f]/55">
            Will any other adult (18 or older) apply separately?
          </p>
          <div className="flex gap-4">
            <Choice type="radio" name="otherAdult" value="Yes" label="Yes" />
            <Choice type="radio" name="otherAdult" value="No" label="No" />
          </div>
        </div>
      </Section>

      <Section number="4" title="Employment and income">
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.44px] text-[#1e211f]/55">
            Current income source(s), as applicable
          </p>
          <div className="flex flex-wrap gap-4">
            <Choice type="checkbox" name="incomeSources" value="Employment" label="Employment" />
            <Choice type="checkbox" name="incomeSources" value="Self employment" label="Self employment" />
            <Choice type="checkbox" name="incomeSources" value="Benefits" label="Benefits" />
            <Choice type="checkbox" name="incomeSources" value="Retirement" label="Retirement" />
            <Choice type="checkbox" name="incomeSources" value="Other lawful income" label="Other lawful income" />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Employer / business / income source" className="sm:col-span-2">
            <input name="incomeSource" className={controlClass} />
          </Field>
          <Field label="Job title or occupation (if employed)">
            <input name="occupation" className={controlClass} />
          </Field>
          <Field label="Approximate gross monthly household income">
            <input name="monthlyIncome" className={controlClass} />
          </Field>
          <Field label="Additional lawful income applicant wishes considered" className="sm:col-span-2">
            <input name="additionalIncome" className={controlClass} />
          </Field>
          <Field label="Best method for secure income verification" className="sm:col-span-2">
            <input name="incomeVerification" className={controlClass} />
          </Field>
        </div>
        <p className="font-mono text-[13px] leading-[21px] text-[#1e211f]">
          All lawful sources of income are considered consistent with applicable law. Supporting documents should be provided only through an approved secure process.
        </p>
      </Section>

      <Section number="5" title="Rental history">
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Current landlord or property manager (if applicable)" className="sm:col-span-2">
            <input name="landlord" className={controlClass} />
          </Field>
          <Field label="Current landlord contact (if available)">
            <input name="landlordContact" className={controlClass} />
          </Field>
          <Field label="Current monthly rent">
            <input name="currentRent" className={controlClass} />
          </Field>
          <Field label="Reason for moving (optional)" className="sm:col-span-2">
            <input name="reasonForMoving" className={controlClass} />
          </Field>
          <Field label="Previous address (if at current address less than two years)" className="sm:col-span-2">
            <input name="previousAddress" className={controlClass} />
          </Field>
          <Field label="Previous landlord contact (if available)" className="sm:col-span-2">
            <input name="previousLandlord" className={controlClass} />
          </Field>
        </div>
      </Section>

      <Section number="6" title="Pets and assistance animals">
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.44px] text-[#1e211f]/55">
            Pets in household?
          </p>
          <div className="flex gap-4">
            <Choice type="radio" name="pets" value="Yes" label="Yes" />
            <Choice type="radio" name="pets" value="No" label="No" />
          </div>
        </div>
        <Field label="If yes, type / number">
          <input name="petDetails" className={controlClass} />
        </Field>
        <p className="font-mono text-[13px] leading-[21px] text-[#1e211f]">
          Assistance animals are not pets. Requests for reasonable accommodation will be handled separately in accordance with applicable law. Do not disclose diagnoses or medical details here.
        </p>
      </Section>

      <Section number="7" title="Vehicles and parking (if applicable)">
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Number of vehicles requiring parking">
            <input name="vehicleCount" inputMode="numeric" className={controlClass} />
          </Field>
          <Field label="Parking needs or questions">
            <input name="parkingNotes" className={controlClass} />
          </Field>
        </div>
      </Section>

      <Section number="8" title="References (optional)">
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Reference name / relationship">
            <input name="referenceName" className={controlClass} />
          </Field>
          <Field label="Reference phone or email">
            <input name="referenceContact" className={controlClass} />
          </Field>
        </div>
      </Section>

      <Section number="9" title="Applicant acknowledgments and screening consent">
        <p className="font-mono text-[13px] leading-[21px] text-[#1e211f]">
          I certify that the information I provided is accurate to the best of my knowledge. I understand that submitting an application does not guarantee approval, reserve a unit, or create a tenancy. Any screening, including consumer reports or background checks, will occur only with appropriate disclosures, authorization, and compliance with applicable law. I authorize Perrins Peak LLC or its designated screening provider to contact the rental and employment references I supplied for the purpose of evaluating this rental application, as permitted by law.
        </p>
        <Choice
          type="checkbox"
          name="consent"
          value="yes"
          required
          label="I acknowledge the above statement and consent to reference verification. *"
        />
        <Field label="Applicant signature *">
          <SignaturePad />
        </Field>
        <Field label="Date *">
          <input name="signedOn" type="date" required className={controlClass} />
        </Field>
      </Section>

      {error ? (
        <p className="font-mono text-[15px] leading-[24.75px] text-[#9b2c2c]" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className={buttonClass} disabled={pending}>
        {pending ? "Sending" : "Submit Application"}
      </button>
    </form>
  );
}
