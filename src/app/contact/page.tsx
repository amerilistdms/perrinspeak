import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ContactFormPanel } from "@/components/contact-form-panel";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Perrins Peak Properties about an available rental, a leasing question, or assistance as a current resident.",
};

export default function ContactPage() {
  return (
    <>
      <section className="flex min-h-[560px] flex-col justify-end px-4 pb-12 pt-28 sm:px-6 lg:h-[684px] lg:px-[50px] lg:pb-[100px]">
        <div className="mx-auto grid w-full max-w-[1340px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_431px]">
          <h1 className="max-w-[754px] text-[clamp(2.35rem,8vw,112px)] font-semibold leading-[0.9] tracking-[-0.06em]">
            We’d Love to
            <br />
            Hear From You
          </h1>
          <div className="max-w-[431px] font-mono text-[15px] leading-[23.1px] text-[#aac0c8]">
            <p>
              Whether you’re interested in one of our available rental properties, have a question about leasing, or need assistance as a current resident, we’re here to help.
            </p>
            <p className="mt-5 border-t border-[#345063] pt-5">
              Please complete the contact form below, and a member of our team will respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-[50px] lg:pb-[118px]">
        <div className="mx-auto flex w-full max-w-[1340px] flex-col bg-white text-[#071522] lg:flex-row">
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:w-[42%] lg:max-w-[470px] lg:shrink-0">
            <Image
              src="/images/contact-portrait.png"
              alt="A Perrins Peak Properties representative speaking with a resident"
              fill
              sizes="(min-width: 768px) 470px, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-10">
            <h2 className="text-[clamp(2.5rem,5vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
              Get in Touch
            </h2>
            <p className="py-5 text-[clamp(1.25rem,2.2vw,31.7px)] leading-[1.24]">
              Perrins Peak Properties | Operated by Perrins Peak LLC
            </p>
            <p className="border-t border-[#345063] py-5 font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
              Serving New York’s Hudson Valley region
            </p>
            <p className="border-t border-[#345063] py-5 font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
              Phone:{" "}
              <a href="tel:+18458738746" className="text-[#b38a44]">
                845-873-8746
              </a>
            </p>
            <p className="border-t border-[#345063] py-5 font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
              Website: www.PerrinsPeakProperties.com
            </p>
          </div>
        </div>
      </section>

      <section id="message" className="bg-[#091b2a] px-4 py-16 sm:px-6 sm:py-24 lg:px-[50px] lg:py-[118px]">
        <div className="mx-auto grid w-full max-w-[1340px] gap-12 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-[100px]">
          <div className="flex flex-col gap-8 lg:pt-1">
            <h2 className="text-[clamp(2.5rem,5vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
              Send Us a
              <br />
              Message
            </h2>
            <p className="font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              Please provide your name, email address, phone number, and a brief description of your inquiry. If you’re contacting us about a specific rental property, be sure to include the property address.
            </p>
          </div>
          <div className="bg-[#102231] px-6 py-8 sm:px-8">
            <Suspense fallback={null}>
              <ContactFormPanel />
            </Suspense>
            <p className="mt-6 font-mono text-xs leading-[19.8px] text-[#aac0c8]">
              We look forward to hearing from you.
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-[340px] overflow-hidden sm:h-[420px] lg:h-[470px]">
        <Image
          src="/images/contact-banner.png"
          alt="Homes in a wooded Hudson Valley neighborhood"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6 text-center sm:gap-14">
          <img
            src="/images/contact-logo.svg"
            alt="Perrins Peak LLC Real Estate Holdings"
            width={462}
            height={167}
            className="h-auto w-[min(462px,80vw)]"
          />
          <p className="max-w-[923px] text-[clamp(1.25rem,2.2vw,31.7px)] font-medium leading-[1.24] tracking-[-0.036em]">
            Perrins Peak Properties is committed to equal housing opportunity.
          </p>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
