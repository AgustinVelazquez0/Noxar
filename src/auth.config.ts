import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Edge-safe Auth.js config. This is the subset that runs in middleware, so it
 * must NOT import the Prisma adapter or any Node-only code. The full config in
 * `auth.ts` spreads this and adds the adapter + email provider.
 */
export default {
  pages: {
    signIn: "/login",
    verifyRequest: "/login/verify",
  },
  providers: [Google],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        return isLoggedIn; // redirect unauthenticated users to /login
      }
      return true;
    },
  },
} satisfies NextAuthConfig;
