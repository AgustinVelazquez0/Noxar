"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";

const DEFAULT_REDIRECT = "/dashboard";

export async function signInWithGoogle() {
  try {
    await signIn("google", { redirectTo: DEFAULT_REDIRECT });
  } catch (error) {
    // AuthError = a real auth failure (e.g. missing/invalid credentials).
    // Anything else (notably NEXT_REDIRECT) must be re-thrown to let Next
    // complete the redirect.
    if (error instanceof AuthError) {
      redirect("/login?error=google");
    }
    throw error;
  }
}

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    redirect("/login?error=email");
  }

  try {
    await signIn("resend", { email, redirectTo: DEFAULT_REDIRECT });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/login?error=email");
    }
    throw error;
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
