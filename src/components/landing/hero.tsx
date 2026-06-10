import Link from "next/link";

export function Hero() {
  return (
    <section className="mx-auto max-w-[820px] px-6 pt-20 pb-16 text-center sm:px-10 sm:pt-24 sm:pb-20">
      <div className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-nox/30 bg-nox/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-nox">
        <span className="size-[5px] rounded-full bg-nox" />
        Now in private beta
      </div>

      <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-[52px]">
        Your studio runs on
        <br />
        <span className="text-nox">Noxar</span> now.
      </h1>

      <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.7] text-faint">
        The operating system for professional music producers. Manage projects,
        deliver tracks, get paid — without leaving your workflow.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="#waitlist"
          className="rounded-lg bg-nox px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-nox-dim"
        >
          Join the waitlist
        </Link>
        <Link
          href="#workflow"
          className="rounded-lg border border-line px-7 py-3.5 text-sm text-faint transition-colors hover:border-neutral-600 hover:text-white"
        >
          See how it works
        </Link>
      </div>

      <p className="mt-3.5 text-xs text-dim">No credit card. No hype. Just the tool.</p>
    </section>
  );
}
