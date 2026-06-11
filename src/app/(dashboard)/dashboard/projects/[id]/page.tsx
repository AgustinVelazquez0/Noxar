import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  FileAudio,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getProject } from "@/lib/data";
import { StatusBadge } from "@/components/status-badge";
import { AddFileForm } from "@/components/forms/add-file-form";
import { CopyLink } from "@/components/delivery/copy-link";
import { formatCurrency, formatDate } from "@/lib/format";
import { btnGhost, btnPrimary, card } from "@/lib/ui";
import { deleteProject, setProjectStatus } from "@/app/actions/projects";
import { deleteProjectFile } from "@/app/actions/files";
import { createDeliveryLink, deleteDeliveryLink } from "@/app/actions/delivery";

export const metadata: Metadata = {
  title: "Project",
};

const PROJECT_STATUSES = ["ACTIVE", "IN_REVIEW", "DELIVERED", "CLOSED"];

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const project = await getProject(user.id, id);
  if (!project) notFound();

  const meta = [
    { label: "Client", value: project.clientName ?? "—" },
    { label: "Client email", value: project.clientEmail ?? "—" },
    { label: "Deadline", value: formatDate(project.deadline) },
    { label: "BPM", value: project.bpm?.toString() ?? "—" },
    { label: "Key", value: project.musicalKey ?? "—" },
    { label: "Genre", value: project.genre ?? "—" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/dashboard/projects"
          className="inline-flex items-center gap-1.5 text-[13px] text-faint transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Projects
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
              {project.title}
            </h1>
            <StatusBadge status={project.status} />
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/dashboard/projects/${id}/edit`} className={btnGhost}>
              <Pencil className="size-4" aria-hidden />
              Edit
            </Link>
            <form action={deleteProject}>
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
      </div>

      {/* Status + meta */}
      <div className={card}>
        <form
          action={setProjectStatus}
          className="flex flex-wrap items-end gap-3 border-b border-line pb-5"
        >
          <input type="hidden" name="id" value={id} />
          <div>
            <label htmlFor="status" className="mb-1.5 block text-[13px] text-faint">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={project.status}
              className="rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm text-white outline-none focus:border-nox"
            >
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/_/g, " ").toLowerCase()}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className={btnGhost}>
            Update status
          </button>
        </form>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-[12px] text-dim">{item.label}</dt>
              <dd className="mt-0.5 truncate text-sm text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {project.notes && (
          <div className="mt-5 border-t border-line pt-5">
            <p className="text-[12px] text-dim">Notes</p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-faint">
              {project.notes}
            </p>
          </div>
        )}
      </div>

      {/* Files */}
      <section>
        <h2 className="mb-3 text-sm font-medium text-white">Files</h2>
        <div className={card}>
          {project.files.length === 0 ? (
            <p className="text-[13px] text-faint">
              No files yet. Link a stem, master, or session below.
            </p>
          ) : (
            <ul className="mb-5 divide-y divide-line">
              {project.files.map((file) => (
                <li
                  key={file.id}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0"
                >
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-2.5 text-sm text-white hover:text-nox"
                  >
                    <FileAudio className="size-4 shrink-0 text-faint" aria-hidden />
                    <span className="truncate">{file.name}</span>
                    <span className="rounded-full border border-line px-2 py-0.5 text-[10px] text-dim">
                      {file.type.toLowerCase()}
                    </span>
                    <ExternalLink className="size-3.5 shrink-0 text-dim" aria-hidden />
                  </a>
                  <form action={deleteProjectFile}>
                    <input type="hidden" name="id" value={file.id} />
                    <input type="hidden" name="projectId" value={id} />
                    <button
                      type="submit"
                      aria-label="Remove file"
                      className="text-dim transition-colors hover:text-red-400"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-line pt-5">
            <AddFileForm projectId={id} />
          </div>
        </div>
      </section>

      {/* Delivery links */}
      <section>
        <h2 className="mb-3 text-sm font-medium text-white">Delivery links</h2>
        <div className={card}>
          {project.deliveryLinks.length === 0 ? (
            <p className="text-[13px] text-faint">
              No delivery links yet. Create one to share with your client.
            </p>
          ) : (
            <ul className="mb-5 space-y-3">
              {project.deliveryLinks.map((link) => (
                <li
                  key={link.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 p-3"
                >
                  <div className="space-y-1.5">
                    <CopyLink token={link.token} />
                    <div className="flex items-center gap-3 text-[12px] text-dim">
                      <StatusBadge status={link.status} />
                      <span>{link.viewCount} views</span>
                      {link.password && <span>· password</span>}
                      {link.expiresAt && (
                        <span>· expires {formatDate(link.expiresAt)}</span>
                      )}
                    </div>
                    {link.clientFeedback && (
                      <p className="text-[12px] text-faint">
                        Feedback: {link.clientFeedback}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/d/${link.token}`}
                      target="_blank"
                      className="text-dim transition-colors hover:text-white"
                      aria-label="Open delivery link"
                    >
                      <ExternalLink className="size-4" aria-hidden />
                    </Link>
                    <form action={deleteDeliveryLink}>
                      <input type="hidden" name="id" value={link.id} />
                      <input type="hidden" name="projectId" value={id} />
                      <button
                        type="submit"
                        aria-label="Delete delivery link"
                        className="text-dim transition-colors hover:text-red-400"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <form
            action={createDeliveryLink.bind(null, id)}
            className="flex flex-wrap items-end gap-3 border-t border-line pt-5"
          >
            <div>
              <label
                htmlFor="dl-password"
                className="mb-1.5 block text-[13px] text-faint"
              >
                Password (optional)
              </label>
              <input
                id="dl-password"
                name="password"
                type="text"
                placeholder="Leave blank for public"
                className="rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm text-white outline-none placeholder:text-dim focus:border-nox"
              />
            </div>
            <div>
              <label
                htmlFor="dl-expiry"
                className="mb-1.5 block text-[13px] text-faint"
              >
                Expires
              </label>
              <select
                id="dl-expiry"
                name="expiresInDays"
                defaultValue=""
                className="rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm text-white outline-none focus:border-nox"
              >
                <option value="">Never</option>
                <option value="7">In 7 days</option>
                <option value="14">In 14 days</option>
                <option value="30">In 30 days</option>
              </select>
            </div>
            <button type="submit" className={btnPrimary}>
              <Plus className="size-4" aria-hidden />
              Create link
            </button>
          </form>
        </div>
      </section>

      {/* Invoices */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium text-white">Invoices</h2>
          <Link
            href={`/dashboard/invoices/new?projectId=${id}`}
            className="text-[13px] text-nox hover:underline"
          >
            New invoice
          </Link>
        </div>
        <div className={card}>
          {project.invoices.length === 0 ? (
            <p className="text-[13px] text-faint">
              No invoices linked to this project yet.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {project.invoices.map((invoice) => (
                <li key={invoice.id}>
                  <Link
                    href={`/dashboard/invoices/${invoice.id}`}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 hover:text-nox"
                  >
                    <span className="text-sm text-white">
                      {formatCurrency(invoice.amount, invoice.currency)}
                    </span>
                    <StatusBadge status={invoice.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
