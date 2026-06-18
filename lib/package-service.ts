import { getServerSession } from "next-auth";
import type { PackageType } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function createPackage(clientId: string, type: PackageType, title: string, generator: (client: any) => unknown) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: "Unauthorized" };
  const client = await prisma.client.findFirst({
    where: { id: clientId, ownerId: session.user.id },
    include: { intakes: { orderBy: { createdAt: "desc" }, take: 1 } }
  });
  if (!client) return { error: "Client not found" };
  const content = generator(client);
  const pkg = await prisma.marketingPackage.create({
    data: { userId: session.user.id, clientId, type, title: `${client.name} - ${title}`, content: content as object }
  });
  return { id: pkg.id, title: pkg.title, content };
}
