// Imports just the TypeScript type (not actual runtime code) so we get autocomplete and type-checking
import type { NextAuthConfig } from "next-auth";

// Exports the lightweight rulebook so both proxy.ts (Edge) and auth.ts (Node) can share it
export const authConfig = {
  // Tells NextAuth: "If a user isn't allowed on a page, send them to /login instead of the default built-in login screen"
  pages: { signIn: "/login" },

  // Callbacks are functions NextAuth runs automatically during specific events
  callbacks: {
    // Runs on every request intercepted by proxy.ts before the page renders.
    // `auth` = the user's current session (or null), `nextUrl` = the URL they are trying to visit
    authorized({ auth, request: { nextUrl } }) {
      // Converts auth?.user into a strict true/false boolean (e.g., object -> true, null/undefined -> false)
      const loggedIn = !!auth?.user;

      // If they are trying to visit any route starting with /dashboard...
      // return true (let them in) if logged in, or false (block them & redirect to /login) if not
      if (nextUrl.pathname.startsWith("/dashboard")) return loggedIn;

      // If they are NOT on /dashboard (e.g., they visited /login or /) AND they are already logged in...
      // bounce them straight to /dashboard so they don't see the login page again
      if (loggedIn) return Response.redirect(new URL("/dashboard", nextUrl));

      // Otherwise (not on /dashboard and not logged in), allow them to view the public page
      return true;
    },
  },

  // Left empty on purpose so this file stays free of Postgres/bcrypt imports (added later in auth.ts)
  providers: [],

// Checks at compile time that this object matches NextAuthConfig, without stripping its exact inferred types
} satisfies NextAuthConfig;
