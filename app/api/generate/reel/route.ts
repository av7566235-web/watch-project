import { NextResponse } from "next/server";
import { PackageType } from "@prisma/client";
import { generationSchema } from "@/lib/validations";
import { generateReelScript } from "@/lib/ai";
import { createPackage } from "@/lib/package-service";

export async function POST(req: Request) {
  const parsed = generationSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const result = await createPackage(parsed.data.clientId, PackageType.REEL_SCRIPT, "Reel Script Package", generateReelScript);
  return NextResponse.json(result);
}
