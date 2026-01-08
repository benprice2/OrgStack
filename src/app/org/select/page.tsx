import { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Select Organization - OrgStack",
};

export default async function SelectOrgPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/auth/signin");
  }

  const organizations = await prisma.organization.findMany({
    where: {
      memberships: {
        some: {
          userId: session.user.id,
        },
      },
    },
    include: {
      subscription: true,
      memberships: {
        where: {
          userId: session.user.id,
        },
        select: {
          role: true,
        },
      },
    },
  });

  if (organizations.length === 0) {
    redirect("/org/create");
  }

  if (organizations.length === 1) {
    redirect(`/org/${organizations[0].slug}/dashboard`);
  }

  return (
    <div className="mx-auto max-w-2xl py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h1 className="text-3xl font-bold tracking-tight">
            Select Organization
          </h1>
          <p className="mt-2 text-gray-600">
            Choose which organization you want to work with.
          </p>
          <div className="mt-8 space-y-4">
            {organizations.map((org) => (
              <a
                key={org.id}
                href={`/org/${org.slug}/dashboard`}
                className="block rounded-lg border border-gray-200 p-4 hover:border-gray-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{org.name}</h3>
                    <p className="text-sm text-gray-500">
                      {org.memberships[0].role.toLowerCase()}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {org.subscription?.plan.toLowerCase()}
                  </div>
                </div>
              </a>
            ))}
            <a
              href="/org/create"
              className="block rounded-lg border border-dashed border-gray-300 p-4 text-center text-gray-500 hover:border-gray-400 hover:text-gray-600"
            >
              Create New Organization
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
