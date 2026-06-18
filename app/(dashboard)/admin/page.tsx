import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-session";

export default async function AdminPage() {
  await requireAdmin();
  const [users, clients, packages, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.client.count(),
    prisma.marketingPackage.count(),
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 10 })
  ]);

  return (
    <>
      <PageHeader title="Admin dashboard" description="Monitor users, plans, client volume, and package generation activity." />
      <div className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-sm text-graphite">Users</p><p className="mt-2 text-3xl font-black">{users}</p></Card>
        <Card><p className="text-sm text-graphite">Clients</p><p className="mt-2 text-3xl font-black">{clients}</p></Card>
        <Card><p className="text-sm text-graphite">Packages</p><p className="mt-2 text-3xl font-black">{packages}</p></Card>
      </div>
      <Card className="mt-6">
        <h2 className="text-lg font-bold">Recent users</h2>
        <div className="mt-4 divide-y divide-line">
          {recentUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between py-3 text-sm">
              <span>{user.email}</span>
              <span className="font-semibold">{user.plan}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
