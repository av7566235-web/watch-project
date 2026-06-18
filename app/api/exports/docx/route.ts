import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { createDocx } from "@/lib/exports";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const pkg = await prisma.marketingPackage.findFirst({ where: { id, userId: session.user.id } });
  if (!pkg) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const buffer = await createDocx(pkg.title, pkg.content);
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${pkg.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.docx"`
    }
  });
}
