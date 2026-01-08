import { Metadata } from "next";
import { CreateOrgForm } from "@/components/organizations/create-org-form";

export const metadata: Metadata = {
  title: "Create Organization - OrgStack",
};

export default function CreateOrgPage() {
  return (
    <div className="mx-auto max-w-2xl py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h1 className="text-3xl font-bold tracking-tight">
            Create Organization
          </h1>
          <p className="mt-2 text-gray-600">
            Create a new organization to collaborate with your team.
          </p>
          <div className="mt-8">
            <CreateOrgForm />
          </div>
        </div>
      </div>
    </div>
  );
}
