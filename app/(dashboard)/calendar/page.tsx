import { GeneratorPanel } from "@/components/generator-panel";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function CalendarPage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, select: { id: true, name: true } });
  return <><PageHeader title="30-day content calendar" description="Generate a month of channels, hooks, themes, post formats, and CTAs." /><GeneratorPanel clients={clients} endpoint="/api/generate/calendar" label="Generate calendar" /></>;
}
