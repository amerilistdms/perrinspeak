import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GoldLink } from "@/components/gold-link";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Resident Information | Perrins Peak Properties",
  description:
    "General information for current and future Perrins Peak Properties residents, including leasing, maintenance requests, and fair housing.",
};

export default function ResidentsPage() {
  return (
    <>
      <section className="flex min-h-[700px] flex-col justify-end px-4 pb-16 pt-28 sm:px-6 md:min-h-[730px] lg:min-h-[900px] lg:px-[50px] lg:pb-[118px] lg:pt-[170px]">
        <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-12 lg:gap-[71px]">
          <h1 className="max-w-[1080px] text-[clamp(3rem,7vw,112px)] font-semibold leading-[0.9] tracking-[-0.06em]">
            Helpful Information
            <br />
            for Current and
            <br />
            Future Residents
          </h1>
          <p className="max-w-[777px] border-t border-[#345063] pt-5 font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
            At Perrins Peak Properties, we want our residents to have a comfortable and positive rental experience. This page provides general information about leasing, maintenance requests, and contacting our team.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-16 text-[#071522] sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1340px] items-end gap-10 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-[clamp(2.5rem,5vw,72px)] font-semibold leading-[0.94] tracking-[-0.055em]">
            Leasing
            <br />
            Information
          </h2>
          <div className="flex flex-col gap-8">
            <p className="font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
              Interested in renting one of our properties? Our leasing process generally begins with an inquiry and an opportunity to learn more about the property.
            </p>
            <div className="relative aspect-[741/324] w-full overflow-hidden bg-[#132536]">
              <Image
                src="/images/leasing.png"
                alt="A person reviewing a rental application on a clipboard"
                fill
                sizes="(min-width: 1024px) 670px, 100vw"
                className="object-cover"
              />
            </div>
            <p className="font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
              Prospective residents may be asked to complete a{" "}
              <Link href="/apply" className="text-[#b38a44] underline-offset-4 hover:underline">
                rental application
              </Link>{" "}
              and provide supporting documentation as part of the screening process. All applications are reviewed in accordance with applicable laws and established rental criteria.
            </p>
            <GoldLink href="/apply">Rental Application</GoldLink>
          </div>
        </div>
      </section>

      <section className="bg-[#091b2a] px-4 py-16 sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-10">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,670px)] lg:gap-[100px]">
            <div>
              <h2 className="max-w-[415px] text-[clamp(2.5rem,5vw,72px)] font-semibold leading-[0.94] tracking-[-0.055em]">
                Maintenance Requests
              </h2>
              <div className="mt-10 flex flex-col gap-7 font-mono text-[15px] leading-[24.75px] text-[#aac0c8] lg:mt-16">
                <p>
                  We understand that maintenance issues can arise from time to time. Residents are encouraged to report maintenance concerns promptly so they can be reviewed and addressed appropriately.
                </p>
                <p>
                  When submitting a maintenance request, please include your property address, a description of the issue, and the best way to reach you.
                </p>
              </div>
            </div>
            <div className="relative min-h-[280px] lg:min-h-[420px]">
              <Image
                src="/images/maintenance.png"
                alt="A resident reviewing a floor plan on a laptop"
                fill
                sizes="(min-width: 1024px) 670px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col gap-6 border-t border-[#345063] pt-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[600px] font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              For emergencies involving immediate danger, contact the appropriate emergency services first.
            </p>
            <GoldLink href="/contact?reason=maintenance">Submit a Maintenance Request</GoldLink>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1340px] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(280px,670px)] lg:gap-[100px]">
          <div className="flex flex-col gap-10">
            <h2 className="text-[clamp(2.5rem,5vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
              Our Commitment to Fair Housing
            </h2>
            <p className="max-w-[600px] font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              Perrins Peak Properties supports equal housing opportunity and complies with applicable federal, state, and local fair housing laws. We are committed to treating all prospective and current residents fairly and respectfully.
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-[clamp(2.5rem,5vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
                General Questions
              </h2>
              <p className="text-[clamp(1.35rem,2.2vw,31.7px)] font-medium leading-[1.24] tracking-[-0.036em]">
                Have a question about your rental property, lease, or another resident matter?
              </p>
            </div>
            <p className="font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              Please contact us, and we’ll do our best to assist you.
            </p>
            <GoldLink href="/contact">Contact Us</GoldLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
