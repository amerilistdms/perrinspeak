import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enter",
  robots: { index: false, follow: false },
};

export default async function EnterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const next = params.next?.startsWith("/") && !params.next.startsWith("//") ? params.next : "/";

  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-16">
      <form action="/api/enter" method="post" className="w-full max-w-[420px] bg-[#091b2a] p-8">
        <img
          src="/images/logostacked.png"
          alt="Perrins Peak LLC"
          width={360}
          height={130}
          className="mx-auto h-auto w-full max-w-[280px] mix-blend-screen"
        />
        <h1 className="mt-8 text-center text-3xl font-semibold tracking-[-0.04em]">Private site</h1>
        <p className="mt-3 text-center font-mono text-sm leading-6 text-[#aac0c8]">
          Enter the password to view Perrins Peak Properties.
        </p>
        <input type="hidden" name="next" value={next} />
        <label className="mt-8 flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.44px] text-[#aac0c8]">Password</span>
          <input
            type="password"
            name="password"
            required
            autoFocus
            className="h-11 w-full rounded bg-white px-3 text-[15px] text-[#1e211f] outline-none focus-visible:ring-2 focus-visible:ring-[#b38a44]"
          />
        </label>
        {params.error ? (
          <p className="mt-3 font-mono text-sm text-[#d3b67d]">That password is not correct.</p>
        ) : null}
        <button
          type="submit"
          className="mt-6 inline-flex min-h-10 w-full items-center justify-center rounded bg-[#b38a44] px-3.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#071522] transition-colors duration-300 ease-in-out hover:bg-[#d3b67d]"
        >
          Enter
        </button>
      </form>
    </section>
  );
}
