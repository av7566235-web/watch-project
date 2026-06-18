"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  { id: "STARTER", name: "Starter", price: "$19", features: ["5 clients", "50 generations", "PDF and DOCX exports"] },
  { id: "GROWTH", name: "Growth", price: "$49", features: ["25 clients", "250 generations", "Priority generation workflows"] },
  { id: "AGENCY", name: "Agency", price: "$129", features: ["Unlimited clients", "Admin reporting", "White-label ready exports"] }
];

export default function BillingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  async function checkout(plan: string) {
    setLoading(plan);
    const res = await fetch("/api/stripe/checkout", { method: "POST", body: JSON.stringify({ plan }) });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    setLoading(null);
  }

  return (
    <>
      <PageHeader title="Subscription plans" description="Choose the workspace capacity that matches your marketing operation." />
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.id} className={plan.id === "GROWTH" ? "border-anisek" : ""}>
            <h2 className="text-xl font-bold">{plan.name}</h2>
            <p className="mt-4 text-4xl font-black">{plan.price}<span className="text-sm font-semibold text-graphite">/mo</span></p>
            <div className="mt-5 space-y-3">
              {plan.features.map((feature) => <div key={feature} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-mint" />{feature}</div>)}
            </div>
            <Button className="mt-6 w-full" onClick={() => checkout(plan.id)} disabled={loading === plan.id}>{loading === plan.id ? "Opening..." : "Upgrade"}</Button>
          </Card>
        ))}
      </div>
    </>
  );
}
