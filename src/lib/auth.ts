import { PrismaAdapter } from "@auth/prisma-adapter";
import { NextAuthOptions } from "next-auth";
import { prisma } from "@/lib/prisma";
import { Adapter } from "next-auth/adapters";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;

        // Get user's active organization context
        const membership = await prisma.membership.findFirst({
          where: { userId: token.sub },
          include: {
            organization: {
              include: {
                subscription: true,
              },
            },
          },
          orderBy: { createdAt: "asc" },
        });

        if (membership) {
          session.organization = {
            id: membership.organizationId,
            name: membership.organization.name,
            slug: membership.organization.slug,
            role: membership.role,
            plan: membership.organization.subscription?.plan || "FREE",
          };
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
};
