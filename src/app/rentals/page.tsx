import type { Metadata } from "next";
import Image from "next/image";
import { GoldLink } from "@/components/gold-link";
import { ContactForm } from "@/components/inquiry-forms";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Available Rentals",
  description:
    "Browse current residential rental listings from Perrins Peak Properties and inquire about a home in New York’s Hudson Valley.",
};

const listingDetails = [
  "Property address and location",
  "Monthly rental rate",
  "Number of bedrooms and bathrooms",
  "Property photos and features",
  "Availability and anticipated move in date",
  "Rental requirements and application information",
  "Contact information to schedule a showing",
];

const collage = [
  { src: "/images/listing-a.png", alt: "Modern home with a wood facade", className: "left-0 top-0 h-[24.4%] w-[32.5%]" },
  { src: "/images/listing-b.png", alt: "House reflected across a pond", className: "left-[33.7%] top-[11.4%] h-[12.9%] w-[17.4%]" },
  { src: "/images/listing-c.png", alt: "Large suburban home with a wide lawn", className: "left-0 top-[25.3%] h-[49.4%] w-[66%]" },
  { src: "/images/listing-d.png", alt: "Yellow house with dark shutters", className: "left-[67.4%] top-[25.3%] h-[24.4%] w-[32.6%]" },
  { src: "/images/listing-e.png", alt: "Small cream-colored home", className: "left-[14.7%] top-[75.7%] h-[13.3%] w-[17.9%]" },
  { src: "/images/listing-f.png", alt: "Blue-gray house with a front walk", className: "left-[33.7%] top-[75.6%] h-[24.4%] w-[32.3%]" },
];

export default function RentalsPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:min-h-[900px] lg:px-[50px] lg:pb-16 lg:pt-40">
        <img
          src="/images/rentals-figure.svg"
          alt=""
          width={485}
          height={469}
          className="pointer-events-none absolute -right-6 bottom-0 hidden h-auto w-[280px] -scale-y-100 opacity-25 md:block lg:hidden"
        />
        <div className="relative mx-auto grid w-full max-w-[1340px] items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,510px)] lg:gap-x-6">
          <div className="max-w-[861px]">
            <h1 className="text-[clamp(2.35rem,8vw,112px)] font-semibold leading-[0.9] tracking-[-0.06em]">
              Find Your Next
              <br />
              Place to Call
              <br />
              Home
            </h1>
            <img
              src="/images/rentals-figure.svg"
              alt=""
              width={485}
              height={469}
              className="pointer-events-none mx-auto mt-6 hidden h-auto w-[min(420px,72%)] -scale-y-100 lg:block"
            />
          </div>
          <div className="grid items-start gap-6 md:grid-cols-[minmax(0,352px)_minmax(0,1fr)] md:gap-8 lg:contents">
          <div className="relative h-[206px] overflow-hidden sm:h-[240px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[360px]">
            <Image
              src="/images/rentals-hero.png"
              alt="A family unpacking boxes in a bright living room"
              fill
              sizes="(min-width: 1024px) 510px, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="max-w-[510px] space-y-4 font-mono text-[15px] leading-[24.75px] text-[#aac0c8] lg:col-start-2">
            <p>
              Searching for a new home? At Perrins Peak Properties, we offer residential rental opportunities designed to provide comfort, convenience, and a welcoming living environment.
            </p>
            <p>
              Browse our current listings below to explore available homes, view property details, and learn more about scheduling a showing.
            </p>
          </div>
          </div>
        </div>
      </section>

      <section className="bg-[#091b2a] px-4 py-16 sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1340px] items-stretch gap-12 lg:grid-cols-[minmax(0,625px)_minmax(0,1fr)] lg:gap-[72px]">
          <div className="flex flex-col gap-10 lg:gap-16">
            <h2 className="max-w-[498px] text-[clamp(2.5rem,5vw,72px)] font-semibold leading-[0.94] tracking-[-0.055em]">
              Explore Our Current Listings
            </h2>
            <div>
              <p className="text-[clamp(1.25rem,2vw,25px)] font-semibold leading-7 tracking-[-0.875px] text-[#b38a44]">
                Each available property listing may include
              </p>
              <ul className="mt-6 border-t border-[#345063]">
                {listingDetails.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 border-b border-[#345063] py-4 font-mono text-[15px] leading-[24.75px]"
                  >
                    <span className="min-w-0 flex-1">{item}</span>
                    <img src="/images/check.svg" alt="" width={24} height={24} className="shrink-0" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative min-h-[320px] lg:min-h-[660px]">
            <Image
              src="/images/listings-laptop.png"
              alt="Hands typing on a laptop showing a property listing"
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-white px-4 py-16 text-[#071522] sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1340px] gap-12 lg:grid-cols-2 lg:gap-[70px]">
          <div>
            <h2 className="text-[clamp(2.5rem,5vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
              Interested in a
              <br />
              Property?
            </h2>
            <p className="mt-6 max-w-[560px] font-mono text-[15px] leading-[24.75px] text-[#1e211f]">
              We encourage prospective residents to contact us for additional information or to arrange a property tour. Ready to apply? Start the rental application.
            </p>
            <GoldLink href="/apply" className="mt-8">
              Rental Application
            </GoldLink>
          </div>
          <div className="bg-[#eee] p-6 sm:p-8">
            <ContactForm defaultReason="Available rental" tone="light" />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-[1340px] items-stretch gap-12 lg:grid-cols-[minmax(0,585px)_minmax(0,1fr)] lg:gap-[100px]">
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <Image
              src="/images/rentals-call.png"
              alt="A resident speaking with Perrins Peak Properties by phone"
              fill
              sizes="(min-width: 1024px) 585px, 100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
          <div className="flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-8">
              <h2 className="text-[clamp(2.5rem,5vw,74.9px)] font-semibold leading-[0.94] tracking-[-0.056em]">
                Don’t See the Right
                <br />
                Property?
              </h2>
              <p className="font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
                Our rental availability changes periodically. If you don’t see a home that meets your needs today, feel free to contact us to ask about upcoming rental opportunities. We’d be happy to share information about available properties that may be a good fit.
              </p>
              <GoldLink href="/contact">Contact Perrins Peak Properties</GoldLink>
            </div>
            <p className="font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              All rental opportunities are subject to availability, applicable screening criteria, and fair housing laws. Rental terms and property details are subject to confirmation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 text-[#f5f7f5] sm:px-6 lg:px-[50px] lg:py-0">
        <div className="relative mx-auto w-full max-w-[1340px] lg:h-[886px]">
          <article className="relative z-10 w-full bg-[#091b2a]/95 p-8 lg:absolute lg:top-[27.3%] lg:w-[683px]">
            <h2 className="text-[clamp(2rem,4vw,52px)] font-semibold leading-none tracking-[-0.045em]">
              Property Address
            </h2>
            <p className="mt-7 font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              <span className="text-[#b38a44]">Location:</span> City, New York
              <br />
              <span className="text-[#b38a44]">Monthly Rent:</span> $X,XXX
              <br />
              <span className="text-[#b38a44]">Number of Bedrooms:</span> X
              <br />
              <span className="text-[#b38a44]">Number of Bathrooms:</span> X
              <br />
              <span className="text-[#b38a44]">Availability:</span> Contact for Details
            </p>
            <p className="mt-4 max-w-[560px] font-mono text-[15px] leading-[24.75px] text-[#aac0c8]">
              <span className="text-[#b38a44]">Description:</span> Spacious residential rental with updated interiors and comfortable living spaces.
            </p>
            <div className="mt-6">
              <GoldLink href="/apply">Apply</GoldLink>
            </div>
          </article>
          <div className="relative mt-10 hidden h-[640px] lg:absolute lg:top-[4.5%] lg:left-[56%] lg:mt-0 lg:block lg:h-[91%] lg:w-[44%]">
            {collage.map((photo) => (
              <div key={photo.src} className={`absolute overflow-hidden ${photo.className}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="390px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
