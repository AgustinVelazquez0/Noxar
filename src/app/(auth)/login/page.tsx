import Link from "next/link";
import type { Metadata } from "next";
import { NoxarLogo } from "@/components/noxar-logo";
import { signInWithEmail, signInWithGoogle } from "@/app/actions/auth";

export const metadata: Metadata = {
  title: "Sign in",
};

const errorMessages: Record<string, string> = {
  google: "Couldn't sign in with Google. Try again.",
  email: "Couldn't send the magic link. Check the address and try again.",
  Configuration: "Sign-in isn't configured yet. Add your auth credentials.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-night px-6 py-12">
      <div className="w-full max-w-[380px]">
        <Link href="/" className="mb-10 flex justify-center">
          <NoxarLogo markSize={32} />
        </Link>

        <div className="rounded-2xl border border-line bg-surface p-8">
          <h1 className="text-center text-[22px] font-medium tracking-[-0.02em] text-white">
            Sign in to Noxar
          </h1>
          <p className="mt-2 text-center text-[13px] text-faint">
            Run your studio from one place.
          </p>

          {error && (
            <p className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-center text-xs text-red-400">
              {errorMessages[error] ?? "Something went wrong. Try again."}
            </p>
          )}

          <form action={signInWithGoogle} className="mt-6">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-neutral-600"
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-line" />
            <span className="text-[11px] uppercase tracking-[0.1em] text-dim">
              or
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <form action={signInWithEmail} className="space-y-3">
            <input
              type="email"
              name="email"
              required
              placeholder="your@email.com"
              aria-label="Email address"
              className="w-full rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-dim focus:border-nox"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-nox px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-nox-dim"
            >
              Send magic link
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-dim">
          By continuing you agree to Noxar&apos;s Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
      />
    </svg>
  );
}
