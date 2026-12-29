import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import sql from "@/lib/db";
import { authConfig } from "./auth.config";

const Login = z.object({ email: z.email(), password: z.string().min(6) });

export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = Login.safeParse(credentials);
        if (!parsed.success) return null;

        const [user] = await sql`
          SELECT id, email, password FROM users
          WHERE email = ${parsed.data.email}`;
        if (!user) return null;

        const ok = await bcrypt.compare(parsed.data.password, user.password);
        return ok ? { id: user.id, email: user.email } : null;
      },
    }),
  ],
});