import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parth Belwal — Engineering & Applied AI",
  description: "Parth Belwal, BITS Pilani graduate building applied AI. Explore Nyaya AI, a consumer-rights RAG assistant, and the evidence, tradeoffs, and thinking behind the build.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
