import type { Metadata } from "next";
import Image from "next/image";
import { GoldLink } from "@/components/gold-link";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Perrins Peak Properties is a privately owned residential real estate company focused on property ownership, leasing, and maintaining quality rental homes.",
};

const principles = [
  {
    icon: "/images/quality.svg",
    title: "Quality Over Quantity",
    copy: "We believe that thoughtful property ownership and proper maintenance are more important than simply growing the number of properties in a portfolio.",
    divider: false,
  },
  {
    icon: "/images/handshake.svg",
    title: "Respect for Our Residents",
    copy: "We value the people who live in our properties and believe that mutual respect and open communication help create successful rental relationships.",
    divider: true,
  },
  {
    icon: "/images/chart-line.svg",
    title: "Continuous Property Improvement",
    copy: "We are committed to keeping our properties functional, attractive, and well-maintained through regular upkeep and continuous improvements.",
    divider: false,
  },
  {
    icon: "/images/timer.svg",
    title: "Long Term Commitment",
    copy: "We view real estate ownership as a long term investment in both our properties and the communities where they are located.",
    divider: true,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[732px] flex-col overflow-hidden lg:h-[clamp(899px,62.4vw,1100px)]">
        <Image
          src="/images/about-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,12,20,0.88)_0%,rgba(4,12,20,0.58)_48%,rgba(4,12,20,0.18)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,12,20,0.72)_0%,rgba(4,12,20,0)_55%)]" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-12 pt-32 sm:px-6 lg:px-[50px] lg:pb-[70px] lg:pt-[145px]">
          <p className="max-w-[360px] font-mono text-[15px] leading-[24.75px] text-white lg:ml-auto">
            Perrins Peak Properties is a privately owned residential real estate company focused on
            property ownership, leasing, and maintaining quality rental homes.
          </p>
          <h1 className="mt-auto max-w-[1100px] text-[clamp(2.35rem,8vw,112px)] font-semibold leading-[0.9] tracking-[-0.06em]">
            Locally Focused.
            <br />
            Privately Owned.
            <br />
            Committed to
            <br />
            Quality.
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:gap-10 lg:px-[50px] xl:gap-[100px]">
          <p className="text-[clamp(1.35rem,2.2vw,31.7px)] font-medium leading-[1.24] tracking-[-0.036em]">
            Operating under <span className="text-[#b38a44]">Perrins Peak LLC</span>, our company
            takes a hands on approach to real estate ownership with an emphasis on responsible
            property management and positive resident experiences.
          </p>
          <p className="border-l border-[#b38a44] pl-6 font-mono text-[15px] leading-[24.75px] text-[#aac0c8] lg:self-center">
            We understand that choosing a rental home is an important decision. That’s why we
            believe in clear communication, straightforward leasing practices, and maintaining
            properties that residents can feel good about calling home.
          </p>
        </div>
      </section>

      <section className="bg-[#091b2a] py-16 sm:py-20 lg:py-[100px]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
          <h2 className="text-[clamp(2.6rem,5.2vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
            Our Philosophy
          </h2>
          <div className="mt-10 grid border-t border-[#345063] md:grid-cols-2">
            {principles.map((item) => (
              <article
                key={item.title}
                className={`flex flex-col gap-4 border-b border-[#345063] p-6 transition-colors duration-500 ease-in-out hover:bg-[#132536] sm:p-8 ${
                  item.divider ? "md:border-l" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <img src={item.icon} alt="" width={32} height={32} />
                  <h3 className="text-[clamp(1.2rem,2vw,25px)] font-semibold leading-7 tracking-[-0.875px]">
                    {item.title}
                  </h3>
                </div>
                <p className="font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-[#071522] sm:py-20 lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,525px)_minmax(0,1fr)] lg:gap-[72px] lg:px-[50px]">
          <div className="relative h-[320px] overflow-hidden sm:h-[420px] lg:h-[573px]">
            <Image
              src="/images/hudson-valley.png"
              alt="Green hills above a lake in the Hudson Valley"
              fill
              sizes="(min-width: 1024px) 525px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-[clamp(2.5rem,5vw,72px)] font-semibold leading-[0.94] tracking-[-0.055em]">
              Rooted in the
              <br />
              Hudson Valley
            </h2>
            <div className="mt-8 space-y-6 font-mono text-[15px] leading-[24.75px] text-[#1e211f] lg:mt-10">
              <p>
                Our residential real estate interests are focused on New York’s Hudson Valley
                region, including Orange County and surrounding communities. We appreciate the
                character, convenience, and lifestyle that these communities offer.
              </p>
              <p>
                As our portfolio evolves, we remain committed to providing quality rental housing
                and maintaining a professional, approachable experience for prospective and current
                residents.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-end lg:px-[50px]">
          <div>
            <p className="max-w-md font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              We invite you to explore our available rental homes and contact us with any questions.
            </p>
            <div className="mt-4">
              <GoldLink href="/rentals">View Available Rentals</GoldLink>
            </div>
          </div>
          <h2 className="text-[clamp(2.5rem,5.2vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em] lg:text-right">
            Get to Know Our
            <br />
            Properties
          </h2>
        </div>
        <div className="mx-auto mt-8 w-full max-w-[1440px] px-4 sm:px-6 lg:mt-10 lg:px-[50px]">
          <div className="relative h-[220px] overflow-hidden sm:h-[280px] lg:h-[251px]">
            <Image
              src="/images/rental-home.png"
              alt="A bright living room with a person reviewing papers"
              fill
              sizes="(min-width: 1440px) 1340px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
