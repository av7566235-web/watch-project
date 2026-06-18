import { ClientForm } from "@/components/client-form";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";

export default function NewClientPage() {
  return (
    <>
      <PageHeader title="New client" description="Capture the details ANISEK needs to generate precise marketing assets." />
      <Card><ClientForm /></Card>
    </>
  );
}
