import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

async function main() {
  const passwordHash = await bcrypt.hash("password123", 12);
  const user = await prisma.user.upsert({
    where: { email: "admin@anisek.ai" },
    update: {},
    create: {
      email: "admin@anisek.ai",
      name: "ANISEK Admin",
      passwordHash,
      role: "ADMIN",
      plan: "AGENCY"
    }
  });

  await prisma.client.upsert({
    where: { id: "demo-client" },
    update: {},
    create: {
      id: "demo-client",
      ownerId: user.id,
      name: "Northstar Studio",
      industry: "Creative services",
      website: "https://example.com",
      audience: "Founders and marketing leads at early-stage startups",
      goals: "Increase qualified leads, build authority, and convert discovery calls",
      tone: "Confident, crisp, warm",
      channels: ["LinkedIn", "Instagram", "TikTok"]
    }
  });
}

main().finally(async () => prisma.$disconnect());
