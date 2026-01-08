import { useSession } from "next-auth/react";
import { useOrganization } from "@/hooks/useOrganization";
import { Permission } from "@/lib/rbac";

interface RequirePermissionProps {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RequirePermission({
  permission,
  children,
  fallback = null,
}: RequirePermissionProps) {
  const { data: session } = useSession();
  const { can } = useOrganization();

  if (!session?.user || !can[permission]) {
    return fallback;
  }

  return children;
}
