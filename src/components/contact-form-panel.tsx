"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/inquiry-forms";

export function ContactFormPanel() {
  const reason = useSearchParams().get("reason");

  return <ContactForm defaultReason={reason === "maintenance" ? "Maintenance request" : ""} />;
}
