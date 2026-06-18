import { IntakeForm } from "@/components/intake-form";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function IntakePage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, select: { id: true, name: true } });
  return (
    <>
      <PageHeader title="Business intake" description="Add offer, differentiation, competitive, and constraint inputs for stronger strategy generation." />
      <Card>{clients.length ? <IntakeForm clients={clients} /> : <p className="text-sm text-graphite">Create a client first.</p>}</Card>
    </>
  );
}
