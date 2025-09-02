import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
// DB adapter removed to avoid runtime errors when DATABASE_URL is not set.

const providers = [] as any[];
if (process.env.GOOGLE_ID && process.env.GOOGLE_SECRET) {
  providers.push(
    Google({ clientId: process.env.GOOGLE_ID, clientSecret: process.env.GOOGLE_SECRET })
  );
}

// Fallback demo credentials provider so the auth page doesn't 500 when no OAuth is configured.
if (providers.length === 0) {
  providers.push(
    Credentials({
      name: "Demo",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (process.env.DEMO_AUTH === "true") {
          return { id: "demo", name: "Demo User", email: credentials?.email || "demo@handyflows.com" } as any;
        }
        return null;
      },
    })
  );
}

const handler = NextAuth({
  session: { strategy: "jwt" },
  providers,
  debug: process.env.NODE_ENV !== "production",
  callbacks: {
    // Allow any verified provider user (no domain restriction)
    async session({ session, user }) {
      if (session.user) {
        // Attach id if adapter/user is available
        try {
          (session.user as unknown as { id?: string }).id = (user as unknown as { id: string }).id;
        } catch {}
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
