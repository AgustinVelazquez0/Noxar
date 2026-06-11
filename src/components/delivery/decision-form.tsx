"use client";

import { useActionState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { submitDeliveryDecision, type FormState } from "@/app/actions/delivery";
import { fieldTextarea } from "@/lib/ui";

export function DecisionForm({ token }: { token: string }) {
  const action = submitDeliveryDecision.bind(null, token);
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    {},
  );

  return (
    <form action={formAction} className="space-y-3">
      <textarea
        name="feedback"
        placeholder="Optional notes for the producer…"
        className={fieldTextarea}
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          name="decision"
          value="APPROVED"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/90 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-60"
        >
          <Check className="size-4" aria-hidden />
          Approve
        </button>
        <button
          type="submit"
          name="decision"
          value="REVISION_REQUESTED"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm text-faint transition-colors hover:border-neutral-600 hover:text-white disabled:opacity-60"
        >
          <RotateCcw className="size-4" aria-hidden />
          Request revision
        </button>
      </div>
      {state.error && <p className="text-[13px] text-red-400">{state.error}</p>}
    </form>
  );
}
