import { NextResponse } from "next/server";
import { PackageType } from "@prisma/client";
import { generationSchema } from "@/lib/validations";
import { generateStrategy } from "@/lib/ai";
import { createPackage } from "@/lib/package-service";

export async function POST(req: Request) {
  const parsed = generationSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const result = await createPackage(parsed.data.clientId, PackageType.STRATEGY, "AI Marketing Strategy", (client) => generateStrategy(client, parsed.data.notes));
  return NextResponse.json(result);
}
