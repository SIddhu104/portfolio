import { z } from "zod";
const s = (n = 200) => z.string().max(n);
const url = z.string().max(600).refine((v) => v === "" || /^(https?:\/\/|\/|mailto:)/i.test(v), "Use a full https:// link");

export const contentSchema = z.object({
  name: s(80), initials: s(4), role: s(80), headlineStart: s(120), headlineAccent: s(60),
  intro: s(400), availability: s(80), photo: url, resume: url,
  email: s(120), phone: s(40), location: s(80), about: s(1200),
  socials: z.object({ linkedin: url, github: url, behance: url, instagram: url }),
  stats: z.array(z.object({ label: s(40), value: s(10) })).max(4),
  education: z.array(z.object({ school: s(120), degree: s(120), years: s(30), grade: s(40), description: s(400) })).max(10),
  skills: z.array(z.object({ name: s(40), level: z.number().min(0).max(100), category: s(30) })).max(40),
  projects: z.array(z.object({
    id: s(40), title: s(100), category: s(30), year: z.number().int().min(1990).max(2100),
    thumbnail: url, description: s(600), role: s(80), tools: z.array(s(30)).max(12), liveUrl: url, githubUrl: url,
  })).max(30),
});
export type Content = z.infer<typeof contentSchema>;
