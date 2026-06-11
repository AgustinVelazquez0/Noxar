import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getInvoices } from "@/lib/data";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import { btnPrimary } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Invoices",
};

export default async function InvoicesPage() {
  const user = await requireUser();
  const invoices = await getInvoices(user.id);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
          Invoices
        </h1>
        <Link href="/dashboard/invoices/new" className={btnPrimary}>
          <Plus className="size-4" aria-hidden />
          New invoice
        </Link>
      </div>

      {invoices.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-line p-12 text-center">
          <p className="text-sm font-medium text-white">No invoices yet</p>
          <p className="mx-auto mt-1.5 max-w-sm text-[13px] text-faint">
            Bill a client in seconds. Stripe payments arrive in a later release.
          </p>
          <Link href="/dashboard/invoices/new" className={`${btnPrimary} mt-5`}>
            <Plus className="size-4" aria-hidden />
            New invoice
          </Link>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line">
          {invoices.map((invoice) => (
            <li key={invoice.id}>
              <Link
                href={`/dashboard/invoices/${invoice.id}`}
                className="flex items-center justify-between gap-4 bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {invoice.clientName}
                  </p>
                  <p className="mt-0.5 truncate text-[13px] text-faint">
                    {invoice.project?.title ?? "No project"}
                    {invoice.dueDate && ` · due ${formatDate(invoice.dueDate)}`}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-white">
                    {formatCurrency(invoice.amount, invoice.currency)}
                  </span>
                  <StatusBadge status={invoice.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
