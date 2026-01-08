import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export type Permission =
  | "manageUsers"
  | "manageOrg"
  | "manageBilling"
  | "createProjects"
  | "deleteProjects";

const rolePermissions: Record<Role, Permission[]> = {
  OWNER: [
    "manageUsers",
    "manageOrg",
    "manageBilling",
    "createProjects",
    "deleteProjects",
  ],
  ADMIN: ["manageUsers", "createProjects", "deleteProjects"],
  MEMBER: [],
};

export async function checkPermission(
  orgId: string,
  permission: Permission
): Promise<boolean> {
  const session = await getServerSession(authOptions);
  if (!session?.user) return false;

  const membership = await prisma.membership.findFirst({
    where: {
      userId: session.user.id,
      organizationId: orgId,
    },
  });

  if (!membership) return false;

  const permissions = rolePermissions[membership.role];
  return permissions.includes(permission);
}

export async function requirePermission(
  orgId: string,
  permission: Permission
): Promise<void> {
  const hasPermission = await checkPermission(orgId, permission);
  if (!hasPermission) {
    redirect("/unauthorized");
  }
}

export function usePermissions(role: Role) {
  return {
    permissions: rolePermissions[role],
    can: (permission: Permission) => rolePermissions[role].includes(permission),
  };
}
