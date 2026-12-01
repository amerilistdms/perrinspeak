"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const storageKey = "perrins-peak-cookies";

export function CookieNotice() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(storageKey)) setVisible(true);
  }, []);

  function choose(value: "accepted" | "declined") {
    window.localStorage.setItem(storageKey, value);
    setVisible(false);
  }

  if (!visible || pathname === "/enter") return null;

  return (
    <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-[#345063] bg-[#102231] px-4 py-3 sm:px-6">
      <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase leading-[18.15px] tracking-[0.44px] text-[#aac0c8]">
          <span aria-hidden="true">[</span>
          <span className="text-[#b38a44]">Cookies</span>
          <span aria-hidden="true">]</span>
        </p>
        <p className="mt-2 font-mono text-[11px] leading-[16.5px] text-[#aac0c8]">
          We use cookies to help this site work smoothly and understand how it is used.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => choose("declined")}
          className="inline-flex min-h-[34px] items-center justify-center rounded border border-[#345063] bg-[#efefef] px-2.5 text-[10px] font-semibold uppercase leading-[16.5px] tracking-[0.25px] text-[#071522] transition-colors duration-300 ease-in-out hover:bg-[#d3b67d]"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="inline-flex min-h-[34px] items-center justify-center rounded bg-[#b38a44] px-2.5 text-[10px] font-semibold uppercase leading-[16.5px] tracking-[0.25px] text-[#071522] transition-colors duration-300 ease-in-out hover:bg-[#d3b67d]"
        >
          Accept
        </button>
      </div>
      </div>
    </aside>
  );
}
