"use client";

import { FormEvent, useState } from "react";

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

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company_website") || "").trim()) return;
    setSent(true);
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
          label="I acknowledge the above statement and consent to reference verification."
        />
        <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Applicant signature *">
            <input name="signature" required className={controlClass} />
          </Field>
          <Field label="Date *">
            <input name="signedOn" type="date" required className={controlClass} />
          </Field>
        </div>
      </Section>

      <button type="submit" className={buttonClass}>
        Submit Application
      </button>
    </form>
  );
}
