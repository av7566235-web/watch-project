import { GeneratorPanel } from "@/components/generator-panel";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function CaptionsPage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, select: { id: true, name: true } });
  return <><PageHeader title="Caption generator" description="Create high-converting captions with hooks, body copy, CTAs, and hashtags." /><GeneratorPanel clients={clients} endpoint="/api/generate/caption" label="Generate caption" /></>;
}
