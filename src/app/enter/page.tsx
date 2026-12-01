import type { Metadata } from "next";
import { Suspense } from "react";
import { EnterForm } from "./enter-form";

export const metadata: Metadata = {
  title: "Enter",
  robots: { index: false, follow: false },
};

export default function EnterPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-16">
      <Suspense
        fallback={
          <div className="w-full max-w-[420px] bg-[#091b2a] p-8 font-mono text-sm text-[#aac0c8]">Loading…</div>
        }
      >
        <EnterForm />
      </Suspense>
    </section>
  );
}
