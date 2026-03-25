import { z } from 'zod';

export const quoteRequestSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  company: z.string().optional().or(z.literal('')),
  projectType: z.enum(['RESIDENTIAL', 'COMMERCIAL', 'HOSPITALITY', 'WELLNESS', 'MULTIFAMILY']),
  environment: z.enum(['INDOOR', 'OUTDOOR', 'BOTH']),
  preferredSize: z.string().optional(),
  budgetRange: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(20),
});

export const consultationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  company: z.string().optional().or(z.literal('')),
  projectType: z.enum(['RESIDENTIAL', 'COMMERCIAL', 'HOSPITALITY', 'WELLNESS', 'MULTIFAMILY']),
  environment: z.enum(['INDOOR', 'OUTDOOR', 'BOTH']),
  preferredDate: z.string().min(4),
  preferredTime: z.string().min(2),
  notes: z.string().optional(),
  depositAmount: z.coerce.number().min(0),
});
