"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label, Textarea } from "@/components/ui/input";

export function GeneratorPanel({ clients, endpoint, label }: { clients: { id: string; name: string }[]; endpoint: string; label: string }) {
  const [output, setOutput] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    const res = await fetch(endpoint, {
      method: "POST",
      body: JSON.stringify({ clientId: formData.get("clientId"), notes: formData.get("notes") })
    });
    const data = await res.json();
    setOutput(data.content || data);
    setLoading(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
      <form action={submit} className="rounded-lg border border-line bg-white p-5 shadow-soft">
        <div>
          <Label>Client</Label>
          <select name="clientId" className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm" required>
            {clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}
          </select>
        </div>
        <div className="mt-5"><Label>Creative notes</Label><Textarea name="notes" /></div>
        <Button className="mt-5 w-full" disabled={loading}>{loading ? "Generating..." : label}</Button>
      </form>
      <div className="min-h-96 rounded-lg border border-line bg-ink p-5 text-white shadow-soft">
        <pre className="whitespace-pre-wrap text-sm leading-6">{output ? JSON.stringify(output, null, 2) : "Your generated package will appear here."}</pre>
      </div>
    </div>
  );
}
