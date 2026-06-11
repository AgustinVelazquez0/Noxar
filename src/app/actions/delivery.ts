"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth-helpers";
import { generateToken, hashPassword, verifyPassword } from "@/lib/crypto";
import { deliveryCookieName } from "@/lib/delivery";

export type FormState = { error?: string };

const createSchema = z.object({
  password: z.string().trim().max(100).optional(),
  expiresInDays: z.string().optional(),
});

export async function createDeliveryLink(projectId: string, formData: FormData) {
  const user = await requireUser();

  const owned = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
    select: { id: true },
  });
  if (!owned) return;

  const parsed = createSchema.safeParse({
    password: formData.get("password") ?? undefined,
    expiresInDays: formData.get("expiresInDays") ?? undefined,
  });
  if (!parsed.success) return;

  const days = parsed.data.expiresInDays
    ? Number.parseInt(parsed.data.expiresInDays, 10)
    : 0;
  const expiresAt =
    days && !Number.isNaN(days)
      ? new Date(Date.now() + days * 24 * 60 * 60 * 1000)
      : null;

  try {
    await db.deliveryLink.create({
      data: {
        projectId,
        token: generateToken(),
        password: parsed.data.password
          ? hashPassword(parsed.data.password)
          : null,
        expiresAt,
      },
    });
  } catch (error) {
    console.error("[delivery] create failed", error);
  }
  revalidatePath(`/dashboard/projects/${projectId}`);
}

export async function deleteDeliveryLink(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  if (!id || !projectId) return;

  try {
    const owned = await db.project.findFirst({
      where: { id: projectId, userId: user.id },
      select: { id: true },
    });
    if (!owned) return;
    await db.deliveryLink.deleteMany({ where: { id, projectId } });
  } catch (error) {
    console.error("[delivery] delete failed", error);
  }
  revalidatePath(`/dashboard/projects/${projectId}`);
}

// ── Public actions (no auth) ──────────────────────────────────

export async function unlockDelivery(
  token: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  const link = await db.deliveryLink.findUnique({
    where: { token },
    select: { id: true, password: true },
  });
  if (!link?.password) return { error: "This link is not protected." };

  if (!verifyPassword(password, link.password)) {
    return { error: "Incorrect password." };
  }

  const store = await cookies();
  store.set(deliveryCookieName(link.id), "1", {
    httpOnly: true,
    sameSite: "lax",
    path: `/d/${token}`,
    maxAge: 60 * 60 * 24,
  });
  redirect(`/d/${token}`);
}

const decisionSchema = z.object({
  decision: z.enum(["APPROVED", "REVISION_REQUESTED"]),
  feedback: z.string().trim().max(2000).optional(),
});

export async function submitDeliveryDecision(
  token: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = decisionSchema.safeParse({
    decision: formData.get("decision"),
    feedback: formData.get("feedback") ?? undefined,
  });
  if (!parsed.success) return { error: "Pick approve or request a revision." };

  try {
    await db.deliveryLink.update({
      where: { token },
      data: {
        status: parsed.data.decision,
        clientFeedback: parsed.data.feedback || null,
      },
    });
  } catch (error) {
    console.error("[delivery] decision failed", error);
    return { error: "Could not submit. Try again." };
  }

  revalidatePath(`/d/${token}`);
  return {};
}
