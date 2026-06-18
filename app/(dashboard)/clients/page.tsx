import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function ClientsPage() {
  const session = await requireSession();
  const clients = await prisma.client.findMany({ where: { ownerId: session.user.id }, orderBy: { createdAt: "desc" } });

  return (
    <>
      <PageHeader title="Clients" description="Manage client brands, audiences, goals, tones, and channel mix." action={<LinkButton href="/clients/new">New client</LinkButton>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <Card key={client.id}>
            <h2 className="text-lg font-bold">{client.name}</h2>
            <p className="mt-1 text-sm text-graphite">{client.industry}</p>
            <p className="mt-4 line-clamp-3 text-sm leading-6 text-graphite">{client.audience}</p>
            <div className="mt-4 flex flex-wrap gap-2">{client.channels.map((channel) => <span key={channel} className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold">{channel}</span>)}</div>
          </Card>
        ))}
      </div>
    </>
  );
}
