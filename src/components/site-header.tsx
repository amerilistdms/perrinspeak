"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GoldLink } from "@/components/gold-link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/rentals", label: "Available Rentals" },
  { href: "/residents", label: "Resident Information" },
];

function linkClass(active: boolean) {
  return `py-2 text-[11px] font-semibold uppercase leading-[18.15px] tracking-[0.44px] decoration-from-font underline-offset-4 transition-colors hover:text-[#b38a44] hover:underline ${
    active ? "border-b border-[#b38a44] text-[#f5f7f5]" : "text-[#f5f7f5]"
  }`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-in-out ${
          shown || open
            ? "border-b border-white/40 bg-[#091b2a]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[92px] w-full max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:px-[50px]">
          <Link href="/" className="shrink-0">
            <img
              src="/images/logo.png"
              alt="Perrins Peak LLC"
              width={400}
              height={42}
              className="h-auto w-[min(300px,64vw)] shrink-0 mix-blend-screen md:w-[340px] xl:w-[400px]"
            />
          </Link>

          <nav className="ml-auto hidden items-center gap-5 xl:gap-[26px] lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href === pathname)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-3 lg:ml-5 lg:flex">
            <GoldLink href="/apply">Apply</GoldLink>
            <GoldLink href="/contact" variant="light">
              Contact Us
            </GoldLink>
          </div>

          <button
            type="button"
            className="ml-auto text-[11px] font-semibold uppercase tracking-[0.44px] text-[#f5f7f5] lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open ? (
        <nav
          aria-label="Primary"
          className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-8 bg-[#071522] px-6 lg:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-center text-sm font-semibold uppercase tracking-[0.44px] ${
                item.href === pathname ? "text-[#b38a44]" : "text-[#f5f7f5]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <GoldLink href="/apply">Apply</GoldLink>
            <GoldLink href="/contact" variant="light">
              Contact Us
            </GoldLink>
          </div>
        </nav>
      ) : null}
    </>
  );
}
