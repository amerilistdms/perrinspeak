import { GoldLink } from "@/components/gold-link";
import Link from "next/link";

function BracketLabel({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase leading-[18.15px] tracking-[0.44px] text-[#aac0c8]">
      <span aria-hidden="true">[</span>
      <span className="text-[#b38a44]">{children}</span>
      <span aria-hidden="true">]</span>
    </p>
  );
}

const linkClass =
  "text-xs uppercase leading-[19.8px] tracking-[0.42px] transition-colors duration-300 ease-in-out hover:text-[#b38a44]";

export function SiteFooter() {
  return (
    <section className="border-t border-[#345063] bg-[#091b2a] px-4 pb-8 pt-16 sm:px-6 sm:pt-20 lg:px-[50px] lg:pt-[110px]">
      <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-14 lg:min-h-[220px] lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[707px]">
          <h2 className="max-w-[587px] text-[clamp(2.75rem,5.2vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
            Your Next Home Could Be Waiting
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <GoldLink href="/rentals">View Available Properties</GoldLink>
            <GoldLink href="/apply">Apply</GoldLink>
            <GoldLink href="/contact" variant="light">
              Contact Us
            </GoldLink>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-10 lg:gap-14">
          <img
            src="/images/logo.png"
            alt="Perrins Peak LLC"
            width={460}
            height={48}
            className="h-12 w-auto max-w-none shrink-0 self-start mix-blend-screen"
          />
          <div className="flex flex-wrap gap-8 sm:gap-10 lg:gap-14">
            <div className="flex min-w-[124px] flex-col gap-[11px]">
              <BracketLabel>Explore</BracketLabel>
              <Link href="/rentals" className={linkClass}>
                Available Rentals
              </Link>
              <Link href="/about" className={linkClass}>
                Our Approach
              </Link>
            </div>
            <div className="flex min-w-[96px] flex-col gap-[11px]">
              <BracketLabel>Connect</BracketLabel>
              <Link href="/apply" className={linkClass}>
                Apply
              </Link>
              <Link href="/contact" className={linkClass}>
                Contact Us
              </Link>
              <a href="tel:+18458738746" className={linkClass}>
                845-873-8746
              </a>
              <Link href="#top" className={linkClass}>
                Back to top
              </Link>
            </div>
            <div className="flex flex-col gap-[11px]">
              <BracketLabel>Social</BracketLabel>
              <div className="flex gap-[11px]">
                <a href="/contact" aria-label="Facebook" className="transition-opacity duration-300 ease-in-out hover:opacity-70">
                  <img src="/images/facebook.svg" alt="" width={24} height={24} />
                </a>
                <a href="/contact" aria-label="Instagram" className="transition-opacity duration-300 ease-in-out hover:opacity-70">
                  <img src="/images/instagram.svg" alt="" width={24} height={24} />
                </a>
                <a href="/contact" aria-label="TikTok" className="transition-opacity duration-300 ease-in-out hover:opacity-70">
                  <img src="/images/tiktok.svg" alt="" width={24} height={24} />
                </a>
                <a href="/contact" aria-label="LinkedIn" className="transition-opacity duration-300 ease-in-out hover:opacity-70">
                  <img src="/images/linkedin.svg" alt="" width={24} height={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 flex w-full max-w-[1340px] flex-col gap-3 border-t border-[#345063] pt-5 font-mono text-[10px] leading-[16.5px] text-[#aac0c8] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Perrins Peak Properties</p>
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="transition-colors duration-300 ease-in-out hover:text-[#b38a44]">
            Privacy Policy
          </Link>
          <p>Terms & Conditions</p>
        </div>
      </div>
    </section>
  );
}
