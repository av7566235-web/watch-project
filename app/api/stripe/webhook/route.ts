import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const body = await req.text();
  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Missing webhook config" }, { status: 400 });

  const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userId = session.metadata?.userId;
    const plan = session.metadata?.plan as any;
    if (userId && plan) {
      await prisma.user.update({
        where: { id: userId },
        data: { plan, stripeCustomerId: String(session.customer || ""), stripeSubId: String(session.subscription || "") }
      });
    }
  }
  return NextResponse.json({ received: true });
}
