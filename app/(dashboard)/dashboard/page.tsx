import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";

export default async function DashboardPage() {
  const session = await requireSession();
  const [clients, packages, latest] = await Promise.all([
    prisma.client.count({ where: { ownerId: session.user.id } }),
    prisma.marketingPackage.count({ where: { userId: session.user.id } }),
    prisma.marketingPackage.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" }, take: 5, include: { client: true } })
  ]);

  return (
    <>
      <PageHeader title="Dashboard" description="A command center for client marketing packages, content engines, and export-ready deliverables." />
      <div className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-sm text-graphite">Clients</p><p className="mt-2 text-3xl font-black">{clients}</p></Card>
        <Card><p className="text-sm text-graphite">Generated packages</p><p className="mt-2 text-3xl font-black">{packages}</p></Card>
        <Card><p className="text-sm text-graphite">Plan</p><p className="mt-2 text-3xl font-black">{session.user.plan || "FREE"}</p></Card>
      </div>
      <Card className="mt-6">
        <h2 className="text-lg font-bold">Recent output</h2>
        <div className="mt-4 divide-y divide-line">
          {latest.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-3 text-sm">
              <span>{item.title}</span>
              <span className="text-graphite">{item.client.name}</span>
            </div>
          ))}
          {!latest.length && <p className="py-4 text-sm text-graphite">No packages yet. Start with a strategy generator.</p>}
        </div>
      </Card>
    </>
  );
}
