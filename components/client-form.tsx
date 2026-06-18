"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

const channels = ["LinkedIn", "Instagram", "TikTok", "X", "Facebook", "YouTube", "Pinterest"];

export function ClientForm() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  async function submit(formData: FormData) {
    setSaving(true);
    const payload = {
      name: formData.get("name"),
      industry: formData.get("industry"),
      website: formData.get("website"),
      audience: formData.get("audience"),
      goals: formData.get("goals"),
      tone: formData.get("tone"),
      channels: channels.filter((channel) => formData.get(channel))
    };
    const res = await fetch("/api/clients", { method: "POST", body: JSON.stringify(payload) });
    setSaving(false);
    if (res.ok) router.push("/clients");
  }

  return (
    <form action={submit} className="grid gap-5">
      <div><Label>Client name</Label><Input name="name" required /></div>
      <div className="grid gap-5 md:grid-cols-2">
        <div><Label>Industry</Label><Input name="industry" required /></div>
        <div><Label>Website</Label><Input name="website" type="url" /></div>
      </div>
      <div><Label>Audience</Label><Textarea name="audience" required /></div>
      <div><Label>Marketing goals</Label><Textarea name="goals" required /></div>
      <div><Label>Brand tone</Label><Input name="tone" placeholder="Warm, expert, playful..." required /></div>
      <div>
        <Label>Channels</Label>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => (
            <label key={channel} className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm">
              <input name={channel} type="checkbox" defaultChecked={channel === "LinkedIn" || channel === "Instagram"} />
              {channel}
            </label>
          ))}
        </div>
      </div>
      <Button disabled={saving}>{saving ? "Saving..." : "Create client"}</Button>
    </form>
  );
}
