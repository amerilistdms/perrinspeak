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

  if (pathname === "/enter") return null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-in-out ${
          shown || open
            ? "border-b border-white/40 bg-[#091b2a]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center gap-3 px-4 sm:h-[92px] sm:gap-5 sm:px-6 xl:px-[50px]">
          <Link href="/" className="min-w-0 shrink">
            <img
              src="/images/logo.png"
              alt="Perrins Peak LLC"
              width={400}
              height={42}
              className="h-auto w-[min(190px,54vw)] mix-blend-screen sm:w-[230px] md:w-[280px] xl:w-[320px] 2xl:w-[400px]"
            />
          </Link>

          <nav className="ml-auto hidden items-center gap-4 xl:flex 2xl:gap-[26px]" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href === pathname)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-3 xl:ml-5 xl:flex">
            <GoldLink href="/apply">Apply</GoldLink>
            <GoldLink href="/contact" variant="light">
              Contact Us
            </GoldLink>
          </div>

          <button
            type="button"
            className="ml-auto shrink-0 text-[11px] font-semibold uppercase tracking-[0.44px] text-[#f5f7f5] xl:hidden"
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
          className="fixed inset-x-0 top-[76px] z-30 border-b border-[#345063] bg-[#091b2a] px-6 py-6 shadow-[0_18px_40px_rgba(0,0,0,0.28)] sm:top-[92px] xl:hidden"
        >
          <div className="mx-auto flex w-full max-w-[420px] flex-col items-stretch gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2 py-3 text-sm font-semibold uppercase tracking-[0.44px] ${
                  item.href === pathname ? "text-[#b38a44]" : "text-[#f5f7f5]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap gap-3">
              <GoldLink href="/apply">Apply</GoldLink>
              <GoldLink href="/contact" variant="light">
                Contact Us
              </GoldLink>
            </div>
          </div>
        </nav>
      ) : null}
    </>
  );
}
