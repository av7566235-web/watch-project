import { GeneratorPanel } from "@/components/generator-panel";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function PromptsPage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, select: { id: true, name: true } });
  return <><PageHeader title="AI image prompt generator" description="Generate visual prompts for social posts, covers, thumbnails, and campaign concepts." /><GeneratorPanel clients={clients} endpoint="/api/generate/image-prompt" label="Generate image prompt" /></>;
}
