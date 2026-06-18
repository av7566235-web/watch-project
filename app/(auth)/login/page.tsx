"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setError("");
    const res = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false
    });
    if (res?.ok) router.push("/dashboard");
    else setError("Invalid email or password.");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-4">
      <form action={submit} className="w-full max-w-md rounded-lg border border-line bg-white p-6 shadow-soft">
        <Logo />
        <h1 className="mt-8 text-2xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm text-graphite">Use the seeded admin account or your own credentials.</p>
        <div className="mt-6 grid gap-4">
          <div><Label>Email</Label><Input name="email" type="email" defaultValue="admin@anisek.ai" required /></div>
          <div><Label>Password</Label><Input name="password" type="password" defaultValue="password123" required /></div>
        </div>
        {error && <p className="mt-4 text-sm font-semibold text-coral">{error}</p>}
        <Button className="mt-6 w-full">Sign in</Button>
      </form>
    </main>
  );
}
