"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth-helpers";
import { parseAmountToCents } from "@/lib/format";

export type FormState = { error?: string };

const invoiceSchema = z.object({
  clientName: z.string().trim().min(1, "Client name is required.").max(120),
  clientEmail: z
    .string()
    .trim()
    .email("Enter a valid client email.")
    .optional()
    .or(z.literal("")),
  amount: z.string().trim().min(1, "Amount is required."),
  currency: z.string().trim().length(3).default("USD"),
  description: z.string().trim().max(2000).optional(),
  dueDate: z.string().optional(),
  projectId: z.string().optional(),
});

export async function createInvoice(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const parsed = invoiceSchema.safeParse({
    clientName: formData.get("clientName"),
    clientEmail: formData.get("clientEmail") ?? undefined,
    amount: formData.get("amount"),
    currency: formData.get("currency") ?? "USD",
    description: formData.get("description") ?? undefined,
    dueDate: formData.get("dueDate") ?? undefined,
    projectId: formData.get("projectId") ?? undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const cents = parseAmountToCents(parsed.data.amount);
  if (cents <= 0) return { error: "Enter an amount greater than zero." };

  if (!process.env.DATABASE_URL) {
    return { error: "Connect a database (DATABASE_URL) to save invoices." };
  }

  const v = parsed.data;
  // If a project is provided, make sure it belongs to the user.
  let projectId: string | null = v.projectId || null;
  if (projectId) {
    const owned = await db.project.findFirst({
      where: { id: projectId, userId: user.id },
      select: { id: true },
    });
    if (!owned) projectId = null;
  }

  let id: string;
  try {
    const invoice = await db.invoice.create({
      data: {
        userId: user.id,
        projectId,
        clientName: v.clientName,
        clientEmail: v.clientEmail || null,
        amount: cents,
        currency: v.currency.toUpperCase(),
        description: v.description || null,
        dueDate: v.dueDate ? new Date(v.dueDate) : null,
        status: "DRAFT",
      },
    });
    id = invoice.id;
  } catch (error) {
    console.error("[invoices] create failed", error);
    return { error: "Could not create the invoice. Try again." };
  }

  revalidatePath("/dashboard/invoices");
  redirect(`/dashboard/invoices/${id}`);
}

const statusEnum = z.enum(["DRAFT", "SENT", "PAID", "OVERDUE"]);

export async function setInvoiceStatus(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  const status = statusEnum.safeParse(formData.get("status"));
  if (!id || !status.success) return;

  try {
    await db.invoice.updateMany({
      where: { id, userId: user.id },
      data: {
        status: status.data,
        paidAt: status.data === "PAID" ? new Date() : null,
      },
    });
  } catch (error) {
    console.error("[invoices] setStatus failed", error);
  }
  revalidatePath(`/dashboard/invoices/${id}`);
  revalidatePath("/dashboard/invoices");
}

export async function deleteInvoice(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  try {
    await db.invoice.deleteMany({ where: { id, userId: user.id } });
  } catch (error) {
    console.error("[invoices] delete failed", error);
  }
  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}
