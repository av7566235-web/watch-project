"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

export function IntakeForm({ clients }: { clients: { id: string; name: string }[] }) {
  const [saved, setSaved] = useState(false);

  async function submit(formData: FormData) {
    setSaved(false);
    await fetch("/api/intakes", {
      method: "POST",
      body: JSON.stringify({
        clientId: formData.get("clientId"),
        offer: formData.get("offer"),
        differentiator: formData.get("differentiator"),
        competitors: formData.get("competitors"),
        budget: formData.get("budget"),
        constraints: formData.get("constraints")
      })
    });
    setSaved(true);
  }

  return (
    <form action={submit} className="grid gap-5">
      <div>
        <Label>Client</Label>
        <select name="clientId" className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm" required>
          {clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}
        </select>
      </div>
      <div><Label>Core offer</Label><Textarea name="offer" required /></div>
      <div><Label>Differentiator</Label><Textarea name="differentiator" required /></div>
      <div><Label>Competitors</Label><Input name="competitors" required /></div>
      <div><Label>Budget</Label><Input name="budget" required /></div>
      <div><Label>Constraints</Label><Textarea name="constraints" /></div>
      <div className="flex items-center gap-3">
        <Button>Save intake</Button>
        {saved && <span className="text-sm font-semibold text-mint">Intake saved</span>}
      </div>
    </form>
  );
}
