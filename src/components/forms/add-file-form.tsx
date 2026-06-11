"use client";

import { useActionState } from "react";
import { addProjectFile, type FormState } from "@/app/actions/files";
import { fieldInput, fieldLabel, btnGhost } from "@/lib/ui";

export function AddFileForm({ projectId }: { projectId: string }) {
  const action = addProjectFile.bind(null, projectId);
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    {},
  );

  return (
    <form
      action={formAction}
      className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end"
    >
      <div>
        <label htmlFor="file-name" className={fieldLabel}>
          File name
        </label>
        <input
          id="file-name"
          name="name"
          required
          placeholder="track_master_v2.wav"
          className={fieldInput}
        />
      </div>
      <div>
        <label htmlFor="file-url" className={fieldLabel}>
          File URL
        </label>
        <input
          id="file-url"
          name="url"
          type="url"
          required
          placeholder="https://…"
          className={fieldInput}
        />
      </div>
      <div>
        <label htmlFor="file-type" className={fieldLabel}>
          Type
        </label>
        <select id="file-type" name="type" defaultValue="MASTER" className={fieldInput}>
          <option value="STEM">Stem</option>
          <option value="MASTER">Master</option>
          <option value="SESSION">Session</option>
          <option value="OTHER">Other</option>
        </select>
      </div>
      <button type="submit" disabled={pending} className={btnGhost}>
        {pending ? "Adding…" : "Add file"}
      </button>

      {state.error && (
        <p className="text-[13px] text-red-400 sm:col-span-4">{state.error}</p>
      )}
    </form>
  );
}
