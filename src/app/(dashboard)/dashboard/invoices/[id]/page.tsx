import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getInvoice } from "@/lib/data";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { btnGhost, card } from "@/lib/ui";
import { deleteInvoice, setInvoiceStatus } from "@/app/actions/invoices";

export const metadata: Metadata = {
  title: "Invoice",
};

const INVOICE_STATUSES = ["DRAFT", "SENT", "PAID", "OVERDUE"];

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const invoice = await getInvoice(user.id, id);
  if (!invoice) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <Link
          href="/dashboard/invoices"
          className="inline-flex items-center gap-1.5 text-[13px] text-faint transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Invoices
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
              {formatCurrency(invoice.amount, invoice.currency)}
            </h1>
            <StatusBadge status={invoice.status} />
          </div>
          <form action={deleteInvoice}>
            <input type="hidden" name="id" value={id} />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 px-3 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10"
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </form>
        </div>
      </div>

      <div className={card}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <dt className="text-[12px] text-dim">Client</dt>
            <dd className="mt-0.5 text-sm text-white">{invoice.clientName}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-dim">Client email</dt>
            <dd className="mt-0.5 truncate text-sm text-white">
              {invoice.clientEmail ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-dim">Due date</dt>
            <dd className="mt-0.5 text-sm text-white">
              {formatDate(invoice.dueDate)}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-dim">Project</dt>
            <dd className="mt-0.5 text-sm text-white">
              {invoice.project ? (
                <Link
                  href={`/dashboard/projects/${invoice.project.id}`}
                  className="text-nox hover:underline"
                >
                  {invoice.project.title}
                </Link>
              ) : (
                "—"
              )}
            </dd>
          </div>
          {invoice.paidAt && (
            <div>
              <dt className="text-[12px] text-dim">Paid</dt>
              <dd className="mt-0.5 text-sm text-white">
                {formatDate(invoice.paidAt)}
              </dd>
            </div>
          )}
        </dl>

        {invoice.description && (
          <div className="mt-5 border-t border-line pt-5">
            <p className="text-[12px] text-dim">Description</p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-faint">
              {invoice.description}
            </p>
          </div>
        )}
      </div>

      <form
        action={setInvoiceStatus}
        className={`${card} flex flex-wrap items-end gap-3`}
      >
        <input type="hidden" name="id" value={id} />
        <div>
          <label htmlFor="status" className="mb-1.5 block text-[13px] text-faint">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={invoice.status}
            className="rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm text-white outline-none focus:border-nox"
          >
            {INVOICE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.toLowerCase()}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className={btnGhost}>
          Update status
        </button>
      </form>
    </div>
  );
}
