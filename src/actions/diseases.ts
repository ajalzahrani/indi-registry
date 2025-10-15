"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { DiseaseFormValues, diseaseSchema } from "./diseases.validation";
import { revalidatePath } from "next/cache";
/**
 * Get all diseases
 */
export async function getDiseases() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const diseases = await prisma.disease.findMany();
    return { success: true, diseases };
  } catch (error) {
    console.error("Error fetching diseases:", error);
    return { success: false, error: "Error fetching diseases" };
  }
}

/**
 * Get disease by ID
 */
export async function getDiseaseById(diseaseId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const disease = await prisma.disease.findUnique({
      where: { id: diseaseId },
      include: {
        registries: true,
      },
    });

    return { success: true, disease };
  } catch (error) {
    console.error("Error fetching disease:", error);
    return { success: false, error: "Error fetching disease" };
  }
}

/**
 * Create a new disease
 */
export async function createDisease(disease: DiseaseFormValues) {
  const session = await getServerSession(authOptions);

  const validatedFields = diseaseSchema.safeParse(disease);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const newDisease = await prisma.disease.create({
      data: {
        name: disease.name,
        description: disease.description || "",
      },
    });

    return { success: true, disease: newDisease };
  } catch (error) {
    console.error("Error creating disease:", error);
    return { success: false, error: "Error creating disease" };
  }
}

/**
 * Update a disease
 */
export async function updateDisease(
  diseaseId: string,
  disease: DiseaseFormValues
) {
  const session = await getServerSession(authOptions);

  const validatedFields = diseaseSchema.safeParse(disease);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const updatedDisease = await prisma.disease.update({
      where: { id: diseaseId },
      data: disease,
    });

    revalidatePath("/diseases");

    return { success: true, disease: updatedDisease };
  } catch (error) {
    console.error("Error updating disease:", error);
    return { success: false, error: "Error updating disease" };
  }
}

/**
 * Delete a disease
 */
export async function deleteDisease(diseaseId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await prisma.disease.delete({
      where: { id: diseaseId },
    });

    revalidatePath("/diseases");

    return { success: true };
  } catch (error) {
    console.error("Error deleting disease:", error);
    return { success: false, error: "Error deleting disease" };
  }
}
