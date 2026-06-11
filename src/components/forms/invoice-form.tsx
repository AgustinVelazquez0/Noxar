"use client";

import { useActionState } from "react";
import { createInvoice, type FormState } from "@/app/actions/invoices";
import { fieldInput, fieldLabel, fieldTextarea, btnPrimary } from "@/lib/ui";

export function InvoiceForm({
  projects,
  defaultProjectId,
}: {
  projects: { id: string; title: string }[];
  defaultProjectId?: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    createInvoice,
    {},
  );

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="clientName" className={fieldLabel}>
            Client name
          </label>
          <input
            id="clientName"
            name="clientName"
            required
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
            placeholder="client@email.com"
            className={fieldInput}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="amount" className={fieldLabel}>
            Amount
          </label>
          <input
            id="amount"
            name="amount"
            required
            inputMode="decimal"
            placeholder="300.00"
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="currency" className={fieldLabel}>
            Currency
          </label>
          <select
            id="currency"
            name="currency"
            defaultValue="USD"
            className={fieldInput}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="ARS">ARS</option>
          </select>
        </div>
        <div>
          <label htmlFor="dueDate" className={fieldLabel}>
            Due date
          </label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            className={fieldInput}
          />
        </div>
      </div>

      <div>
        <label htmlFor="projectId" className={fieldLabel}>
          Linked project (optional)
        </label>
        <select
          id="projectId"
          name="projectId"
          defaultValue={defaultProjectId ?? ""}
          className={fieldInput}
        >
          <option value="">No project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className={fieldLabel}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Production fee — 1 track, 2 revisions included."
          className={fieldTextarea}
        />
      </div>

      {state.error && <p className="text-[13px] text-red-400">{state.error}</p>}

      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Creating…" : "Create invoice"}
      </button>
    </form>
  );
}
