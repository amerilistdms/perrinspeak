import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { privacySections } from "@/content/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Perrins Peak LLC collects, uses, and protects personal information. Effective November 30, 2026.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="flex min-h-[420px] flex-col justify-end px-4 pb-14 pt-28 sm:px-6 lg:min-h-[520px] lg:px-[50px] lg:pb-16 lg:pt-[170px]">
        <div className="mx-auto w-full max-w-[860px]">
          <h1 className="text-[clamp(3rem,7vw,96px)] font-semibold leading-[0.9] tracking-[-0.06em]">
            Privacy Policy
          </h1>
          <div className="mt-6 max-w-[520px] space-y-2 font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
            <p>Perrins Peak LLC | Perrins Peak Properties</p>
            <p>www.PerrinsPeakProperties.com</p>
            <p>Effective date: November 30, 2026</p>
          </div>
        </div>
      </section>

      <article className="bg-white px-4 py-16 text-[#071522] sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto w-full max-w-[860px] space-y-10 font-mono text-[15px] leading-[26px]">
          {privacySections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-sans text-2xl font-semibold leading-tight tracking-[-0.03em]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) =>
                paragraph.startsWith("Privacy inquiries") ? (
                  <p key={paragraph}>
                    Privacy inquiries may be submitted through the{" "}
                    <Link href="/contact" className="text-[#b38a44] underline underline-offset-2">
                      Contact Us
                    </Link>{" "}
                    page of our website. Please do not include Social Security numbers, banking credentials or other
                    sensitive personal information in general privacy inquiries.
                  </p>
                ) : (
                  <p key={paragraph}>{paragraph}</p>
                ),
              )}
            </section>
          ))}
          <p>© 2026 Perrins Peak LLC. All rights reserved.</p>
        </div>
      </article>

      <SiteFooter />
    </>
  );
}
