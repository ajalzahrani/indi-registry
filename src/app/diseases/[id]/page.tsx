import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getDiseaseById } from "@/actions/diseases";

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const diseaseId = (await params).id;

  // Get department by ID
  const disease = await getDiseaseById(diseaseId);

  console.log(disease);

  if (!disease) {
    notFound();
  }

  return (
    <PageShell>
      <PageHeader
        heading={`${disease.disease?.name} Disease`}
        text="Manage department">
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/diseases">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Diseases
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/diseases/${diseaseId}/edit`}>Edit Disease</Link>
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            {disease.disease?.name}
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">
              {disease.disease?.description}
            </p>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
