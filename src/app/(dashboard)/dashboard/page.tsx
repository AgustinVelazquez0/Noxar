import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban, Plus, Receipt, Send } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getDashboardStats, getProjects } from "@/lib/data";
import { StatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/format";
import { btnPrimary, btnGhost } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const user = await requireUser();
  const [stats, projects] = await Promise.all([
    getDashboardStats(user.id),
    getProjects(user.id),
  ]);
  const firstName = user.name?.split(" ")[0];
  const recent = projects.slice(0, 5);

  const cards = [
    { icon: FolderKanban, label: "Active projects", value: stats.active },
    { icon: Send, label: "Pending delivery", value: stats.pendingDelivery },
    { icon: Receipt, label: "Unpaid invoices", value: stats.unpaidInvoices },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
            {firstName ? `Welcome back, ${firstName}.` : "Welcome to Noxar."}
          </h1>
          <p className="mt-2 text-sm text-faint">
            Your studio command center — projects, delivery, and invoicing.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/projects/new" className={btnPrimary}>
            <Plus className="size-4" aria-hidden />
            New project
          </Link>
          <Link href="/dashboard/invoices/new" className={btnGhost}>
            New invoice
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {cards.map((stat) => (
          <div key={stat.label} className="bg-surface p-5">
            <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-nox/15 text-nox">
              <stat.icon className="size-[18px]" aria-hidden />
            </div>
            <p className="text-2xl font-medium text-white">{stat.value}</p>
            <p className="mt-1 text-[13px] text-faint">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-white">Recent projects</h2>
          <Link
            href="/dashboard/projects"
            className="text-[13px] text-nox hover:underline"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line p-10 text-center">
            <p className="text-sm font-medium text-white">No projects yet</p>
            <p className="mx-auto mt-1.5 max-w-sm text-[13px] text-faint">
              Create your first project to start tracking work, delivering to
              clients, and getting paid.
            </p>
            <Link
              href="/dashboard/projects/new"
              className={`${btnPrimary} mt-5`}
            >
              <Plus className="size-4" aria-hidden />
              New project
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
            {recent.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="flex items-center justify-between gap-4 bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      {project.title}
                    </p>
                    <p className="mt-0.5 truncate text-[13px] text-faint">
                      {project.clientName ?? "No client"} ·{" "}
                      {formatDate(project.updatedAt)}
                    </p>
                  </div>
                  <StatusBadge status={project.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
