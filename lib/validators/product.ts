import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  tagline: z.string().optional(),
  shortDescription: z.string().min(10),
  description: z.string().min(40),
  startingPrice: z.coerce.number().nullable().optional(),
  customQuoteOnly: z.boolean().default(false),
  material: z.string().min(2),
  finish: z.string().min(2),
  waterFlowStyle: z.string().min(2),
  pumpSystem: z.string().min(2),
  lighting: z.string().min(2),
  dimensions: z.string().min(2),
  maintenanceNotes: z.string().min(10),
  installationNotes: z.string().min(10),
  indoorOutdoor: z.enum(['INDOOR', 'OUTDOOR', 'BOTH']),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
});
