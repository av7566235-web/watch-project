import { z } from "zod";

export const clientSchema = z.object({
  name: z.string().min(2),
  industry: z.string().min(2),
  website: z.string().optional(),
  audience: z.string().min(5),
  goals: z.string().min(5),
  tone: z.string().min(2),
  channels: z.array(z.string()).min(1)
});

export const intakeSchema = z.object({
  clientId: z.string().min(1),
  offer: z.string().min(5),
  differentiator: z.string().min(5),
  competitors: z.string().min(2),
  budget: z.string().min(1),
  constraints: z.string().optional()
});

export const generationSchema = z.object({
  clientId: z.string().min(1),
  notes: z.string().optional()
});
