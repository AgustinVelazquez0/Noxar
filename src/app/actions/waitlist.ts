"use server";

import { z } from "zod";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";

const schema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
});

export type WaitlistState = {
  status: "idle" | "success" | "already" | "error";
  message?: string;
};

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  const parsed = schema.safeParse({ email: formData.get("email") });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Enter a valid email address.",
    };
  }

  const { email } = parsed.data;

  // Placeholder mode: until a real database is wired up (DATABASE_URL), we
  // don't want the form to hard-fail. Log the signup and report success.
  if (!process.env.DATABASE_URL) {
    console.info(`[waitlist] (no DATABASE_URL) would store: ${email}`);
    return { status: "success" };
  }

  try {
    await db.waitlistEntry.create({
      data: { email, source: "landing" },
    });
    return { status: "success" };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      // Unique constraint: this email is already on the list.
      return { status: "already" };
    }

    console.error("[waitlist] failed to store signup", error);
    return {
      status: "error",
      message: "Something went wrong. Try again in a moment.",
    };
  }
}
