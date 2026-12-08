import NextAuth, { type NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { clearFailures, isLocked, noteFailure } from "@/lib/loginThrottle";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      // Never log emails or results here: server logs are not the place for them.
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) return null;

        const ip = String(req?.headers?.["x-forwarded-for"] ?? "").split(",")[0].trim();
        const key = `${ip}|${credentials.email.toLowerCase()}`;
        if (isLocked(key)) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });
        const valid =
          !!user && (await bcrypt.compare(credentials.password, user.passwordHash));

        if (!user || !valid) {
          noteFailure(key);
          return null;
        }

        clearFailures(key);
        return { id: user.id, email: user.email, role: user.role };
      },
    }),
  ],

  // An admin sign-in lasts a working day, not the default 30 days.
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/admin/login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

