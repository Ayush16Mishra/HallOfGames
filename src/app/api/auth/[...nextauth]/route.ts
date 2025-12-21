// src/app/api/auth/[...nextauth]/route.ts
import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { verifyUser, createUser } from "@/lib/db"; // your DB helpers

export const authOptions: AuthOptions = {
  providers: [
    // --- Credentials (email/password) ---
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        // Try to find user in DB
        let user = await verifyUser(credentials.email, credentials.password);

        // If not exists, optionally create
        if (!user) {
          user = await createUser(credentials.email, credentials.password);
        }

        return { id: user.id, email: user.email, role: user.role };
      },
    }),

    // --- Google OAuth ---
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  session: { strategy: "jwt" },
  secret: process.env.JWT_SECRET,

  callbacks: {
    async jwt({ token, user, account }) {
      // Credentials login
      if (account?.provider === "credentials" && user) {
        token.userId = user.id;
        token.role = user.role;
        token.email = user.email ?? undefined;
      }

      // Google login
      if (account?.provider === "google" && user) {
        token.userId = token.sub ?? "";       // Google ID
        token.role = "user";            // default role
        token.email = user.email ?? undefined;
      }

      return token;
    },

    async session({ session, token }) {
      session.user = {
        ...session.user,
        userId: token.userId!,
        role: token.role,
        email: token.email,
      };
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
