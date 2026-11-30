import type { Metadata } from "next";
import { FormSlot } from "@/components/form-123";
import { RentalApplicationForm } from "@/components/rental-application-form";
import { SiteFooter } from "@/components/site-footer";
import { form123 } from "@/lib/form-123";

export const metadata: Metadata = {
  title: "Rental Application | Perrins Peak Properties",
  description:
    "Apply for a Perrins Peak Properties rental. Share your contact details, the home you are interested in, and a few details about your household.",
};

export default function ApplyPage() {
  return (
    <>
      <section className="flex min-h-[700px] flex-col justify-end px-4 pb-16 pt-28 sm:px-6 md:min-h-[730px] lg:min-h-[900px] lg:px-[50px] lg:pb-24 lg:pt-[170px]">
        <div className="mx-auto grid w-full max-w-[1340px] items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,460px)]">
          <h1 className="text-[clamp(3rem,7vw,112px)] font-semibold leading-[0.9] tracking-[-0.06em]">
            Rental
            <br />
            Application
          </h1>
          <div className="max-w-[460px] space-y-4 font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
            <p>Perrins Peak LLC | New York residential properties</p>
            <p>
              Complete one application per adult applicant. All applications are reviewed in accordance with applicable laws and established rental criteria.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 text-[#071522] sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto w-full max-w-[860px] bg-[#eee] p-6 sm:p-10">
          <FormSlot formId={form123.application}>
            <RentalApplicationForm />
          </FormSlot>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
