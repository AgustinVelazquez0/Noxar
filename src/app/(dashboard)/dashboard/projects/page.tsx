import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getProjects } from "@/lib/data";
import { StatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/format";
import { btnPrimary } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const user = await requireUser();
  const projects = await getProjects(user.id);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
          Projects
        </h1>
        <Link href="/dashboard/projects/new" className={btnPrimary}>
          <Plus className="size-4" aria-hidden />
          New project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-line p-12 text-center">
          <p className="text-sm font-medium text-white">No projects yet</p>
          <p className="mx-auto mt-1.5 max-w-sm text-[13px] text-faint">
            Every track, revision, and client lives here. Create your first one.
          </p>
          <Link href="/dashboard/projects/new" className={`${btnPrimary} mt-5`}>
            <Plus className="size-4" aria-hidden />
            New project
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                href={`/dashboard/projects/${project.id}`}
                className="block h-full rounded-xl border border-line bg-surface p-5 transition-colors hover:border-neutral-700"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-white">{project.title}</p>
                  <StatusBadge status={project.status} />
                </div>
                <p className="mt-1.5 text-[13px] text-faint">
                  {project.clientName ?? "No client"}
                </p>
                <div className="mt-4 flex items-center gap-3 text-[12px] text-dim">
                  <span>{project._count.files} files</span>
                  <span>·</span>
                  <span>{project._count.invoices} invoices</span>
                  {project.deadline && (
                    <>
                      <span>·</span>
                      <span>due {formatDate(project.deadline)}</span>
                    </>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
