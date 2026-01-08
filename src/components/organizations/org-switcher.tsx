import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Organization {
  id: string;
  name: string;
  slug: string;
  subscription: {
    plan: string;
  };
  memberships: {
    role: string;
  }[];
}

export function OrgSwitcher() {
  const router = useRouter();
  const { data: session } = useSession();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrgs() {
      try {
        const res = await fetch("/api/organizations");
        if (res.ok) {
          const data = await res.json();
          setOrganizations(data);
        }
      } finally {
        setLoading(false);
      }
    }

    loadOrgs();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!session?.user) {
    return null;
  }

  if (organizations.length === 0) {
    return (
      <Link
        href="/org/create"
        className="block rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Create Organization
      </Link>
    );
  }

  return (
    <Select
      defaultValue={session.organization?.slug}
      onValueChange={(slug) => router.push(`/org/${slug}/dashboard`)}
    >
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select organization" />
      </SelectTrigger>
      <SelectContent>
        {organizations.map((org) => (
          <SelectItem key={org.id} value={org.slug}>
            <div className="flex items-center justify-between w-full">
              <span>{org.name}</span>
              <span className="text-sm text-gray-500">
                {org.memberships[0].role}
              </span>
            </div>
          </SelectItem>
        ))}
        <SelectItem value="create">
          <Link href="/org/create" className="block w-full">
            Create New Organization
          </Link>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
