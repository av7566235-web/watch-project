import { Sparkles } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-white">
        <Sparkles className="h-4 w-4" />
      </div>
      <div>
        <div className="text-sm font-black tracking-tight">ANISEK AI</div>
        <div className="text-xs text-graphite">Marketing Manager</div>
      </div>
    </div>
  );
}
