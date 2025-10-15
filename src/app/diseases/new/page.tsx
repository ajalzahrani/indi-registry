"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { createDisease } from "@/actions/diseases";
import {
  diseaseSchema,
  type DiseaseFormValues,
} from "@/actions/diseases.validation";

export default function NewDiseasePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DiseaseFormValues>({
    resolver: zodResolver(diseaseSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = async (data: DiseaseFormValues) => {
    console.log("onSubmit called", data);
    setIsSubmitting(true);
    try {
      const result = await createDisease({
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
      <PageHeader heading="Create Disease" />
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
            onClick={() => router.push("/diseases")}
            type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Disease"}
          </Button>
        </div>
      </form>
    </PageShell>
  );
}
