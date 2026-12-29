"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { authenticate } from "@/lib/auth-actions";

export default function LoginForm() {
  const callbackUrl = useSearchParams().get("callbackUrl") || "/dashboard";
  const [error, formAction, pending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction}>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" required minLength={6} />
      <input type="hidden" name="redirectTo" value={callbackUrl} />
      <button disabled={pending}>Log in</button>
      <p aria-live="polite">{error}</p>
    </form>
  );
}