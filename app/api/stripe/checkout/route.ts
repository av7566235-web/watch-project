import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { absoluteUrl } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { planPrices, stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || !session.user.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { plan } = await req.json();
  const price = planPrices[plan as keyof typeof planPrices];
  if (!price) return NextResponse.json({ error: "Stripe price not configured" }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  const checkout = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: user?.stripeCustomerId || undefined,
    customer_email: user?.stripeCustomerId ? undefined : session.user.email,
    line_items: [{ price, quantity: 1 }],
    success_url: absoluteUrl("/billing?success=true"),
    cancel_url: absoluteUrl("/billing?canceled=true"),
    metadata: { userId: session.user.id, plan }
  });
  return NextResponse.json({ url: checkout.url });
}
