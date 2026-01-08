import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const updateOrgSchema = z.object({
  name: z.string().min(3).max(50).optional(),
  slug: z.string().min(3).max(50).regex(/^[a-z0-9-]+$/).optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: { orgId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Check if user is owner
    const membership = await prisma.membership.findFirst({
      where: {
        userId: session.user.id,
        organizationId: params.orgId,
        role: "OWNER",
      },
    });

    if (!membership) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const json = await req.json();
    const body = updateOrgSchema.parse(json);

    if (body.slug) {
      // Check if slug is available
      const existing = await prisma.organization.findUnique({
        where: { 
          slug: body.slug,
          NOT: { id: params.orgId },
        },
      });
      if (existing) {
        return new NextResponse("Slug already taken", { status: 400 });
      }
    }

    const organization = await prisma.organization.update({
      where: { id: params.orgId },
      data: body,
      include: {
        subscription: true,
      },
    });

    return NextResponse.json(organization);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new NextResponse(JSON.stringify(error.issues), { status: 422 });
    }
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { orgId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Check if user is owner
    const membership = await prisma.membership.findFirst({
      where: {
        userId: session.user.id,
        organizationId: params.orgId,
        role: "OWNER",
      },
    });

    if (!membership) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    await prisma.organization.delete({
      where: { id: params.orgId },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
