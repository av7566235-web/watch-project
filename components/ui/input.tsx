import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-anisek focus:ring-4 focus:ring-blue-100", props.className)} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn("min-h-28 w-full rounded-lg border border-line bg-white px-3 py-3 text-sm outline-none focus:border-anisek focus:ring-4 focus:ring-blue-100", props.className)} />;
}

export function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-2 block text-sm font-semibold text-ink">{children}</label>;
}
