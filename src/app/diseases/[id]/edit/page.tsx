"use client";

import { use, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { updateDisease, getDiseaseById } from "@/actions/diseases";
import {
  DiseaseFormValues,
  diseaseSchema,
} from "@/actions/diseases.validation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Define a type for the page params
interface PageParams {
  id: string;
}

export default function EditDepartmentPage({
  params,
}: {
  params: PageParams | Promise<PageParams>;
}) {
  const resolvedParams = use(params as Promise<PageParams>);
  const diseaseId = resolvedParams.id;

  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DiseaseFormValues>({
    resolver: zodResolver(diseaseSchema),
    defaultValues: {
      id: "",
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      const diseaseResponse = await getDiseaseById(diseaseId);

      if (diseaseResponse.success) {
        reset({
          id: diseaseResponse.disease?.id,
          name: diseaseResponse.disease?.name,
          description: diseaseResponse.disease?.description,
        });
      } else {
        toast({
          title: "Failed to load disease",
          description: diseaseResponse.error,
        });
      }
    };
    fetchData();
  }, [diseaseId, reset]);

  const onSubmit = async (data: DiseaseFormValues) => {
    console.log("onSubmit called", data);
    setIsSubmitting(true);
    try {
      const formDataInstance = new FormData();
      formDataInstance.append("name", data.name);

      const result = await updateDisease(diseaseId, {
        id: data.id,
        name: data.name,
        description: data.description || "",
      });

      if (result.success) {
        toast({
          title: "Disease created successfully",
        });
        router.push("/diseases");
      } else {
        toast({
          title: "Failed to create disease",
          description: result.error,
        });
      }
    } catch (error) {
      console.error("Error creating disease:", error);
      toast({
        title: "Failed to create disease",
        description: "Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <PageHeader heading="Edit Disease" text="Edit the disease details">
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/diseases">
              <ArrowLeft className="h-4 w-4" />
              Back to Diseases
            </Link>
          </Button>
        </div>
      </PageHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Disease Name</Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="Enter disease name"
              className="mt-1"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            onClick={() => router.push(`/diseases/${diseaseId}`)}
            type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Updating..." : "Update Disease"}
          </Button>
        </div>
      </form>
    </PageShell>
  );
}
