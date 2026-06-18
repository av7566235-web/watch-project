import Link from "next/link";
import { BarChart3, CalendarDays, Captions, CreditCard, FileDown, Home, Image, LayoutDashboard, PenLine, ScrollText, Users } from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/intake", label: "Intake", icon: PenLine },
  { href: "/generator", label: "Strategy", icon: BarChart3 },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/captions", label: "Captions", icon: Captions },
  { href: "/reels", label: "Reels", icon: ScrollText },
  { href: "/prompts", label: "Image Prompts", icon: Image },
  { href: "/exports", label: "Exports", icon: FileDown },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/admin", label: "Admin", icon: Home }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cloud">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-line bg-white px-5 py-6 lg:block">
        <Logo />
        <nav className="mt-8 space-y-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-graphite hover:bg-slate-100 hover:text-ink")}>
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur lg:px-8">
          <div className="lg:hidden"><Logo /></div>
          <div className="hidden text-sm text-graphite lg:block">Create complete social packages from client intake in minutes.</div>
          <Link href="/api/auth/signout" className="rounded-lg px-3 py-2 text-sm font-semibold text-graphite hover:bg-slate-100">Sign out</Link>
        </header>
        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
