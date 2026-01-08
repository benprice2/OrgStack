import NextAuth, { DefaultSession } from "next-auth";
import { Role, Plan } from "@prisma/client";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
    } & DefaultSession["user"];
    organization?: {
      id: string;
      name: string;
      slug: string;
      role: Role;
      plan: Plan;
    };
  }

  interface User {
    id: string;
  }
}
