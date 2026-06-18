import { GeneratorPanel } from "@/components/generator-panel";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function StrategyPage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, select: { id: true, name: true } });
  return <><PageHeader title="AI strategy generator" description="Create positioning, content pillars, channel guidance, KPIs, and conversion focus." /><GeneratorPanel clients={clients} endpoint="/api/generate/strategy" label="Generate strategy" /></>;
}
