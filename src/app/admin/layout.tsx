import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import "@/styles/components.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Admin – Anais Fellahi",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sora.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}