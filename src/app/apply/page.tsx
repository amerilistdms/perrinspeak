import type { Metadata } from "next";
import Link from "next/link";
import { RentalApplicationForm } from "@/components/rental-application-form";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Rental Application",
  description:
    "Apply for a Perrins Peak Properties rental. Share your contact details, the home you are interested in, and a few details about your household.",
};

export default function ApplyPage() {
  return (
    <>
      <section className="flex min-h-[700px] flex-col justify-end px-4 pb-16 pt-28 sm:px-6 md:min-h-[730px] lg:min-h-[900px] lg:px-[50px] lg:pb-24 lg:pt-[170px]">
        <div className="mx-auto grid w-full max-w-[1340px] items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,460px)]">
          <h1 className="text-[clamp(2.35rem,8vw,112px)] font-semibold leading-[0.9] tracking-[-0.06em]">
            Rental
            <br />
            Application
          </h1>
          <div className="max-w-[460px] space-y-4 font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
            <p>Perrins Peak LLC | New York residential properties</p>
            <p>
              Complete one application per adult applicant. All applications are reviewed in accordance with applicable laws and established rental criteria.
            </p>
            <p>
              Read the{" "}
              <Link href="/privacy-policy" className="text-[#b38a44] underline underline-offset-2">
                Privacy Policy
              </Link>{" "}
              before you apply.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 text-[#071522] sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto w-full max-w-[860px] bg-[#eee] p-6 sm:p-10">
          <RentalApplicationForm />
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
