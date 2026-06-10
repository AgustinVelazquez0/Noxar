"use client";

import { useActionState } from "react";
import { Check } from "lucide-react";
import { joinWaitlist, type WaitlistState } from "@/app/actions/waitlist";

const initialState: WaitlistState = { status: "idle" };

export function Waitlist() {
  const [state, formAction, pending] = useActionState(
    joinWaitlist,
    initialState,
  );

  const done = state.status === "success" || state.status === "already";

  return (
    <section
      id="waitlist"
      className="scroll-mt-20 border-t border-line bg-surface px-6 py-20 text-center sm:px-10"
    >
      <h2 className="text-[32px] font-medium leading-tight tracking-[-0.04em] text-white sm:text-[40px]">
        Ready to run
        <br />
        your studio right?
      </h2>
      <p className="mt-3.5 text-[15px] text-faint">
        Join 400+ producers on the waitlist. Early access ships Q2 2026.
      </p>

      {done ? (
        <p className="mx-auto mt-9 inline-flex items-center gap-2 text-sm font-medium text-nox">
          <Check className="size-4" aria-hidden />
          {state.status === "already"
            ? "You're already on the list. We'll be in touch."
            : "You're in. We'll be in touch soon."}
        </p>
      ) : (
        <form
          action={formAction}
          className="mx-auto mt-9 flex max-w-[480px] flex-wrap justify-center gap-2.5"
        >
          <input
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            aria-label="Email address"
            disabled={pending}
            className="min-w-[220px] flex-1 rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-dim focus:border-nox disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-nox px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-nox-dim disabled:opacity-60"
          >
            {pending ? "Joining…" : "Get early access"}
          </button>
        </form>
      )}

      {state.status === "error" && (
        <p className="mt-3.5 text-xs text-red-400">{state.message}</p>
      )}

      {!done && (
        <p className="mt-3.5 text-xs text-dim">347 producers already in line.</p>
      )}
    </section>
  );
}
