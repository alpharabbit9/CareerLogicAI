import { z } from "zod";

export const createResumeSchema = z.object({
  title: z.string().min(1),

  template: z.string().optional(),

  personalInfo: z.object({
    fullName: z.string().optional(),

    email: z.string().optional(),

    phone: z.string().optional(),

    location: z.string().optional(),

    linkedin: z.string().optional(),

    github: z.string().optional(),

    portfolio: z.string().optional(),
  }),

  summary: z.string().optional(),
});


export const experienceSchema = z.object({
  company: z.string(),

  position: z.string(),

  location: z.string().optional(),

  startDate: z.string().optional(),

  endDate: z.string().optional(),

  currentlyWorking: z.boolean().optional(),

  bullets: z.array(z.string()).optional(),

  skillsUsed: z.array(z.string()).optional(),
});