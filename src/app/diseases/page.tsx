import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { notFound } from "next/navigation";
import { checkServerPermission } from "@/lib/server-permissions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { getDiseases } from "@/actions/diseases";
import { DiseaseList } from "./components/disease-list";

export default async function DepartmentsPage() {
  await checkServerPermission("manage:diseases");

  const diseases = await getDiseases();
  if (!diseases.success) {
    return notFound();
  }

  return (
    <PageShell>
      <PageHeader heading="Diseases" text="Manage and track diseases">
        <Link href="/diseases/new">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Disease
          </Button>
        </Link>
      </PageHeader>

      <DiseaseList diseases={diseases.diseases || []} />
    </PageShell>
  );
}
