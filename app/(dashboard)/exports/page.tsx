import { Download } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/require-session";
import { formatDate } from "@/lib/utils";

export default async function ExportsPage() {
  const session = await requireSession();
  const packages = await prisma.marketingPackage.findMany({ where: { userId: session.user.id }, include: { client: true }, orderBy: { createdAt: "desc" } });

  return (
    <>
      <PageHeader title="Exports" description="Download generated packages as client-ready PDF or DOCX files." />
      <Card>
        <div className="divide-y divide-line">
          {packages.map((pkg) => (
            <div key={pkg.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-bold">{pkg.title}</h2>
                <p className="text-sm text-graphite">{pkg.client.name} - {formatDate(pkg.createdAt)}</p>
              </div>
              <div className="flex gap-2">
                <a className="inline-flex h-9 items-center gap-2 rounded-lg bg-ink px-3 text-sm font-semibold text-white" href={`/api/exports/pdf?id=${pkg.id}`}><Download className="h-4 w-4" /> PDF</a>
                <a className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-semibold" href={`/api/exports/docx?id=${pkg.id}`}><Download className="h-4 w-4" /> DOCX</a>
              </div>
            </div>
          ))}
          {!packages.length && <p className="py-4 text-sm text-graphite">Generate a package first, then export it here.</p>}
        </div>
      </Card>
    </>
  );
}
