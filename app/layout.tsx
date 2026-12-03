import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parth Belwal — Engineering & Applied AI",
  description: "BITS Pilani graduate building full-stack applications and applied AI projects. Explore Parth Belwal’s projects, research, and the thinking behind the work.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
