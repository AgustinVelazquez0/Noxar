"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/actions/projects";
import { fieldInput, fieldLabel, fieldTextarea, btnPrimary } from "@/lib/ui";

export type ProjectDefaults = {
  title?: string;
  clientName?: string;
  clientEmail?: string;
  deadline?: string;
  bpm?: string;
  musicalKey?: string;
  genre?: string;
  notes?: string;
};

export function ProjectForm({
  action,
  defaults,
  submitLabel,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults?: ProjectDefaults;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    {},
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className={fieldLabel}>
          Project title
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={defaults?.title}
          placeholder="Midnight EP — track 3"
          className={fieldInput}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="clientName" className={fieldLabel}>
            Client name
          </label>
          <input
            id="clientName"
            name="clientName"
            defaultValue={defaults?.clientName}
            placeholder="Artist or label"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="clientEmail" className={fieldLabel}>
            Client email
          </label>
          <input
            id="clientEmail"
            name="clientEmail"
            type="email"
            defaultValue={defaults?.clientEmail}
            placeholder="client@email.com"
            className={fieldInput}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        <div>
          <label htmlFor="deadline" className={fieldLabel}>
            Deadline
          </label>
          <input
            id="deadline"
            name="deadline"
            type="date"
            defaultValue={defaults?.deadline}
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="bpm" className={fieldLabel}>
            BPM
          </label>
          <input
            id="bpm"
            name="bpm"
            type="number"
            min={1}
            max={400}
            defaultValue={defaults?.bpm}
            placeholder="128"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="musicalKey" className={fieldLabel}>
            Key
          </label>
          <input
            id="musicalKey"
            name="musicalKey"
            defaultValue={defaults?.musicalKey}
            placeholder="A min"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="genre" className={fieldLabel}>
            Genre
          </label>
          <input
            id="genre"
            name="genre"
            defaultValue={defaults?.genre}
            placeholder="House"
            className={fieldInput}
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className={fieldLabel}>
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          defaultValue={defaults?.notes}
          placeholder="Reference tracks, revision notes, anything."
          className={fieldTextarea}
        />
      </div>

      {state.error && <p className="text-[13px] text-red-400">{state.error}</p>}

      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
