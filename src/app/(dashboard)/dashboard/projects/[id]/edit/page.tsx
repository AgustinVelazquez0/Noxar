import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getProject } from "@/lib/data";
import { updateProject } from "@/app/actions/projects";
import { ProjectForm } from "@/components/forms/project-form";
import { toDateInput } from "@/lib/format";

export const metadata: Metadata = {
  title: "Edit project",
};

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const project = await getProject(user.id, id);
  if (!project) notFound();

  const action = updateProject.bind(null, id);

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href={`/dashboard/projects/${id}`}
        className="inline-flex items-center gap-1.5 text-[13px] text-faint transition-colors hover:text-white"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to project
      </Link>

      <h1 className="mt-4 mb-8 text-2xl font-medium tracking-[-0.02em] text-white">
        Edit project
      </h1>

      <ProjectForm
        action={action}
        submitLabel="Save changes"
        defaults={{
          title: project.title,
          clientName: project.clientName ?? "",
          clientEmail: project.clientEmail ?? "",
          deadline: toDateInput(project.deadline),
          bpm: project.bpm?.toString() ?? "",
          musicalKey: project.musicalKey ?? "",
          genre: project.genre ?? "",
          notes: project.notes ?? "",
        }}
      />
    </div>
  );
}
