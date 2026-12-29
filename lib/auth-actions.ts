"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export async function authenticate(prev: string | undefined, formData: FormData) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) return "Invalid email or password.";
    throw error; // lets the success redirect through
  }
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}