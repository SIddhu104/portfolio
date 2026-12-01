import type { Content } from "@/lib/schema";
// Defaults shown until you save from /admin. Adjust levels and projects to match your real work.
export const defaults: Content = {
  name: "Your Name", initials: "Y", role: "MERN Stack & Next.js Developer",
  headlineStart: "I build fast full-stack apps that make an", headlineAccent: "Impact Daily",
  intro: "Hi, I'm Your Name, a MERN stack and Next.js developer building fast, scalable web apps from database to pixel.",
  availability: "Available for freelance & full-time roles", photo: "", resume: "",
  email: "you@example.com", phone: "", location: "Nagpur, India",
  about: "I build full-stack web apps with MongoDB, Express, React, Node.js and Next.js. I care about clean APIs, fast pages and interfaces people enjoy using. Write your own story here from the admin panel.",
  socials: { linkedin: "", github: "", behance: "", instagram: "" },
  stats: [{ label: "Years of experience", value: "2+" }, { label: "Projects shipped", value: "15+" }, { label: "Happy clients", value: "5+" }],
  education: [{ school: "Your University", degree: "B.Tech / BCA / MCA in Computer Science", years: "2021 - 2025", grade: "", description: "" }],
  skills: [
    { name: "React", level: 90, category: "Frontend" }, { name: "Next.js", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 80, category: "Frontend" }, { name: "Tailwind CSS", level: 90, category: "Frontend" },
    { name: "Node.js", level: 85, category: "Backend" }, { name: "Express", level: 85, category: "Backend" },
    { name: "REST APIs", level: 85, category: "Backend" }, { name: "JWT Auth", level: 80, category: "Backend" },
    { name: "MongoDB", level: 85, category: "Database" }, { name: "Mongoose", level: 85, category: "Database" },
    { name: "Git & GitHub", level: 85, category: "Tools" }, { name: "Vercel", level: 80, category: "Tools" },
  ],
  projects: [
    { id: "p1", title: "MERN E-commerce app", category: "MERN", year: 2026, thumbnail: "",
      description: "Full-stack store with auth, cart, orders and an admin dashboard. Replace this from the admin panel.",
      role: "Full-stack developer", tools: ["MongoDB", "Express", "React", "Node.js"], liveUrl: "", githubUrl: "" },
    { id: "p2", title: "Next.js SaaS dashboard", category: "Next.js", year: 2026, thumbnail: "",
      description: "Server-rendered dashboard with API routes and role-based access. Replace this from the admin panel.",
      role: "Full-stack developer", tools: ["Next.js", "TypeScript", "MongoDB", "Tailwind"], liveUrl: "", githubUrl: "" },
  ],
};
