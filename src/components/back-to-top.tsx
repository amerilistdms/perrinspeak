"use client";

export function BackToTop({ className }: { className: string }) {
  return (
    <button
      type="button"
      className={`cursor-pointer bg-transparent p-0 text-left ${className}`}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      Back to top
    </button>
  );
}
