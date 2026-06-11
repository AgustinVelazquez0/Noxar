import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { createProject } from "@/app/actions/projects";
import { ProjectForm } from "@/components/forms/project-form";

export const metadata: Metadata = {
  title: "New project",
};

export default async function NewProjectPage() {
  await requireUser();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/dashboard/projects"
        className="inline-flex items-center gap-1.5 text-[13px] text-faint transition-colors hover:text-white"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Projects
      </Link>

      <h1 className="mt-4 mb-8 text-2xl font-medium tracking-[-0.02em] text-white">
        New project
      </h1>

      <ProjectForm action={createProject} submitLabel="Create project" />
    </div>
  );
}
