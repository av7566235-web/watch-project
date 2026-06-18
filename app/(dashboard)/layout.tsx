import { DashboardShell } from "@/components/dashboard-shell";
import { requireSession } from "@/lib/require-session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await requireSession();
  return <DashboardShell>{children}</DashboardShell>;
}
