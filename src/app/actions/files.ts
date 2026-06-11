"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth-helpers";

export type FormState = { error?: string };

const fileSchema = z.object({
  name: z.string().trim().min(1, "File name is required.").max(160),
  url: z.string().trim().url("Enter a valid file URL."),
  type: z.enum(["STEM", "MASTER", "SESSION", "OTHER"]),
});

async function assertOwnership(userId: string, projectId: string) {
  const owned = await db.project.findFirst({
    where: { id: projectId, userId },
    select: { id: true },
  });
  return Boolean(owned);
}

export async function addProjectFile(
  projectId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = fileSchema.safeParse({
    name: formData.get("name"),
    url: formData.get("url"),
    type: formData.get("type"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid file." };
  }

  if (!process.env.DATABASE_URL) {
    return { error: "Connect a database (DATABASE_URL) to attach files." };
  }

  try {
    if (!(await assertOwnership(user.id, projectId))) {
      return { error: "Project not found." };
    }
    await db.projectFile.create({
      data: { projectId, ...parsed.data, size: 0 },
    });
  } catch (error) {
    console.error("[files] add failed", error);
    return { error: "Could not attach the file. Try again." };
  }

  revalidatePath(`/dashboard/projects/${projectId}`);
  return {};
}

export async function deleteProjectFile(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  if (!id || !projectId) return;

  try {
    if (!(await assertOwnership(user.id, projectId))) return;
    await db.projectFile.deleteMany({ where: { id, projectId } });
  } catch (error) {
    console.error("[files] delete failed", error);
  }
  revalidatePath(`/dashboard/projects/${projectId}`);
}
