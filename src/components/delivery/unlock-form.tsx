"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { unlockDelivery, type FormState } from "@/app/actions/delivery";
import { fieldInput, btnPrimary } from "@/lib/ui";

export function UnlockForm({ token }: { token: string }) {
  const action = unlockDelivery.bind(null, token);
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    {},
  );

  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-line bg-surface p-8 text-center">
      <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-nox/15 text-nox">
        <Lock className="size-5" aria-hidden />
      </div>
      <h1 className="text-lg font-medium text-white">Password protected</h1>
      <p className="mt-1.5 text-[13px] text-faint">
        Enter the password to view this delivery.
      </p>
      <form action={formAction} className="mt-6 space-y-3">
        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          aria-label="Password"
          className={fieldInput}
        />
        <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
          {pending ? "Unlocking…" : "Unlock"}
        </button>
        {state.error && (
          <p className="text-[13px] text-red-400">{state.error}</p>
        )}
      </form>
    </div>
  );
}
