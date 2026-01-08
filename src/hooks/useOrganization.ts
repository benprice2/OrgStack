import { useSession } from "next-auth/react";
import { Role, Plan } from "@prisma/client";

interface Organization {
  id: string;
  name: string;
  slug: string;
  role: Role;
  plan: Plan;
}

export function useOrganization() {
  const { data: session } = useSession();
  const organization = session?.organization;

  const isOwner = organization?.role === "OWNER";
  const isAdmin = organization?.role === "ADMIN" || isOwner;
  const isMember = !!organization;

  const can = {
    manageUsers: isAdmin,
    manageOrg: isOwner,
    manageBilling: isOwner,
    createProjects: isAdmin,
    deleteProjects: isAdmin,
  };

  const limits = {
    maxProjects: organization?.plan === "FREE" ? 3 : organization?.plan === "PRO" ? 10 : Infinity,
    maxUsers: organization?.plan === "FREE" ? 5 : organization?.plan === "PRO" ? 20 : Infinity,
  };

  return {
    organization,
    isOwner,
    isAdmin,
    isMember,
    can,
    limits,
  };
}
