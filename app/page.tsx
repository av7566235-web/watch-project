import { ArrowRight, CalendarDays, FileDown, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

const productCards = [
  { title: "AI Strategy", copy: "Positioning, pillars, channels, KPIs", icon: Sparkles },
  { title: "30-Day Calendar", copy: "Daily hooks, formats, CTAs", icon: CalendarDays },
  { title: "Exports", copy: "PDF and DOCX client-ready files", icon: FileDown }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="grid min-h-screen items-center gap-10 px-6 py-10 lg:grid-cols-[1fr_520px] lg:px-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm font-semibold text-graphite">
            <Sparkles className="h-4 w-4 text-anisek" />
            Built for small businesses, creators, startups, and agencies
          </div>
          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-ink sm:text-6xl lg:text-7xl">ANISEK AI Marketing Manager</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite">Generate strategy, 30-day calendars, captions, reel scripts, image prompts, and export-ready client packages from one intake workflow.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/login">Open workspace <ArrowRight className="h-4 w-4" /></LinkButton>
            <LinkButton href="/billing" variant="secondary">View plans</LinkButton>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-cloud p-4 shadow-soft">
          <div className="rounded-lg bg-white p-5">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p className="text-sm font-semibold text-graphite">Package builder</p>
                <h2 className="text-xl font-bold">Northstar Studio</h2>
              </div>
              <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Ready</div>
            </div>
            <div className="mt-5 grid gap-3">
              {productCards.map(({ title, copy, icon: Icon }) => (
                <div key={title} className="flex items-center gap-4 rounded-lg border border-line p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white"><Icon className="h-4 w-4" /></div>
                  <div>
                    <div className="font-bold">{title}</div>
                    <div className="text-sm text-graphite">{copy}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
