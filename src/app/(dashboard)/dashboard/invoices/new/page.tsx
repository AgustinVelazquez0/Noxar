import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getProjects } from "@/lib/data";
import { InvoiceForm } from "@/components/forms/invoice-form";

export const metadata: Metadata = {
  title: "New invoice",
};

export default async function NewInvoicePage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  const user = await requireUser();
  const [{ projectId }, projects] = await Promise.all([
    searchParams,
    getProjects(user.id),
  ]);

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/dashboard/invoices"
        className="inline-flex items-center gap-1.5 text-[13px] text-faint transition-colors hover:text-white"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Invoices
      </Link>

      <h1 className="mt-4 mb-8 text-2xl font-medium tracking-[-0.02em] text-white">
        New invoice
      </h1>

      <InvoiceForm
        projects={projects.map((p) => ({ id: p.id, title: p.title }))}
        defaultProjectId={projectId}
      />
    </div>
  );
}
