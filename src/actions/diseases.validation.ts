import { z } from "zod";

// Disease schema for validation
export const diseaseSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().optional(),
});

export type DiseaseFormValues = z.infer<typeof diseaseSchema>;
