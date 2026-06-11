"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth-helpers";

export type FormState = { error?: string };

const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(120),
  clientName: z.string().trim().max(120).optional(),
  clientEmail: z
    .string()
    .trim()
    .email("Enter a valid client email.")
    .optional()
    .or(z.literal("")),
  deadline: z.string().optional(),
  bpm: z.string().optional(),
  musicalKey: z.string().trim().max(20).optional(),
  genre: z.string().trim().max(60).optional(),
  notes: z.string().trim().max(5000).optional(),
});

function parseForm(formData: FormData) {
  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    clientName: formData.get("clientName") ?? undefined,
    clientEmail: formData.get("clientEmail") ?? undefined,
    deadline: formData.get("deadline") ?? undefined,
    bpm: formData.get("bpm") ?? undefined,
    musicalKey: formData.get("musicalKey") ?? undefined,
    genre: formData.get("genre") ?? undefined,
    notes: formData.get("notes") ?? undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const v = parsed.data;
  const bpmNum = v.bpm ? Number.parseInt(v.bpm, 10) : null;

  return {
    data: {
      title: v.title,
      clientName: v.clientName || null,
      clientEmail: v.clientEmail || null,
      deadline: v.deadline ? new Date(v.deadline) : null,
      bpm: bpmNum && !Number.isNaN(bpmNum) ? bpmNum : null,
      musicalKey: v.musicalKey || null,
      genre: v.genre || null,
      notes: v.notes || null,
    },
  };
}

export async function createProject(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const parsed = parseForm(formData);
  if ("error" in parsed) return { error: parsed.error };

  if (!process.env.DATABASE_URL) {
    return { error: "Connect a database (DATABASE_URL) to save projects." };
  }

  let id: string;
  try {
    const project = await db.project.create({
      data: { ...parsed.data, userId: user.id },
    });
    id = project.id;
  } catch (error) {
    console.error("[projects] create failed", error);
    return { error: "Could not create the project. Try again." };
  }

  revalidatePath("/dashboard/projects");
  redirect(`/dashboard/projects/${id}`);
}

export async function updateProject(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const parsed = parseForm(formData);
  if ("error" in parsed) return { error: parsed.error };

  try {
    const owned = await db.project.findFirst({
      where: { id, userId: user.id },
      select: { id: true },
    });
    if (!owned) return { error: "Project not found." };

    await db.project.update({ where: { id }, data: parsed.data });
  } catch (error) {
    console.error("[projects] update failed", error);
    return { error: "Could not update the project. Try again." };
  }

  revalidatePath(`/dashboard/projects/${id}`);
  redirect(`/dashboard/projects/${id}`);
}

const statusEnum = z.enum(["ACTIVE", "IN_REVIEW", "DELIVERED", "CLOSED"]);

export async function setProjectStatus(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const status = statusEnum.safeParse(formData.get("status"));
  if (!id || !status.success) return;

  try {
    await db.project.updateMany({
      where: { id, userId: user.id },
      data: { status: status.data },
    });
  } catch (error) {
    console.error("[projects] setStatus failed", error);
  }
  revalidatePath(`/dashboard/projects/${id}`);
}

export async function deleteProject(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  try {
    await db.project.deleteMany({ where: { id, userId: user.id } });
  } catch (error) {
    console.error("[projects] delete failed", error);
  }
  revalidatePath("/dashboard/projects");
  redirect("/dashboard/projects");
}
