import Link from "next/link";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { NoxarLogo } from "@/components/noxar-logo";

export const metadata: Metadata = {
  title: "Check your email",
};

export default function VerifyPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-night px-6 py-12">
      <div className="w-full max-w-[380px] text-center">
        <Link href="/" className="mb-10 flex justify-center">
          <NoxarLogo markSize={32} />
        </Link>

        <div className="rounded-2xl border border-line bg-surface p-8">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-nox/15 text-nox">
            <Mail className="size-5" aria-hidden />
          </div>
          <h1 className="text-[22px] font-medium tracking-[-0.02em] text-white">
            Check your email
          </h1>
          <p className="mt-2 text-[13px] leading-[1.6] text-faint">
            We sent you a magic link. Click it to sign in — you can close this
            tab.
          </p>
        </div>

        <Link
          href="/login"
          className="mt-6 inline-block text-xs text-dim transition-colors hover:text-faint"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
