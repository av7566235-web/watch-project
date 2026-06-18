import { GeneratorPanel } from "@/components/generator-panel";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function ReelsPage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, select: { id: true, name: true } });
  return <><PageHeader title="Reel script generator" description="Build short-form scripts with scene timing, visuals, voiceover, and caption starter." /><GeneratorPanel clients={clients} endpoint="/api/generate/reel" label="Generate reel script" /></>;
}
