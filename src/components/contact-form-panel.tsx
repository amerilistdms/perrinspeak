"use client";

import { useSearchParams } from "next/navigation";
import { FormSlot } from "@/components/form-123";
import { ContactForm } from "@/components/inquiry-forms";
import { form123 } from "@/lib/form-123";

export function ContactFormPanel() {
  const reason = useSearchParams().get("reason");

  return (
    <FormSlot formId={form123.contact}>
      <ContactForm defaultReason={reason === "maintenance" ? "Maintenance request" : ""} />
    </FormSlot>
  );
}
