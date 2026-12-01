import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { getContent } from "@/lib/getContent";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: `${c.name} | ${c.role}`, description: c.intro };
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${sans.variable} ${serif.variable}`}><body className="antialiased">{children}</body></html>;
}
