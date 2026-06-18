import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { intakeSchema } from "@/lib/validations";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = intakeSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const client = await prisma.client.findFirst({ where: { id: parsed.data.clientId, ownerId: session.user.id } });
  if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 });
  const intake = await prisma.businessIntake.create({ data: parsed.data });
  return NextResponse.json({ intake }, { status: 201 });
}
