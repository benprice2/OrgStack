import { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { RequirePermission } from "@/components/rbac/require-permission";

export const metadata: Metadata = {
  title: "Organization Settings - OrgStack",
};

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function OrgSettingsPage({ params }: PageProps) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/auth/signin");
  }

  const organization = await prisma.organization.findUnique({
    where: { slug: params.slug },
    include: {
      memberships: {
        include: {
          user: true,
        },
      },
      subscription: true,
    },
  });

  if (!organization) {
    redirect("/org/select");
  }

  return (
    <div className="mx-auto max-w-7xl py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <RequirePermission permission="manageOrg">
            <div>
              <h2 className="text-xl font-semibold">Organization Details</h2>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium">
                    Organization Name
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      defaultValue={organization.name}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium">URL Slug</label>
                  <div className="mt-1">
                    <input
                      type="text"
                      defaultValue={organization.slug}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </RequirePermission>

          <RequirePermission permission="manageUsers">
            <div>
              <h2 className="text-xl font-semibold">Team Members</h2>
              <div className="mt-4">
                <ul className="divide-y divide-gray-200">
                  {organization.memberships.map((membership) => (
                    <li key={membership.id} className="py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <img
                            src={membership.user.image || ""}
                            alt=""
                            className="h-10 w-10 rounded-full"
                          />
                          <div className="ml-3">
                            <p className="font-medium">{membership.user.name}</p>
                            <p className="text-sm text-gray-500">
                              {membership.user.email}
                            </p>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {membership.role.toLowerCase()}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RequirePermission>

          <RequirePermission permission="manageBilling">
            <div>
              <h2 className="text-xl font-semibold">Subscription</h2>
              <div className="mt-4">
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Current Plan</p>
                      <p className="text-lg font-medium">
                        {organization.subscription?.plan || "FREE"}
                      </p>
                    </div>
                    <button className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                      Manage Subscription
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </RequirePermission>
        </div>
      </div>
    </div>
  );
}
