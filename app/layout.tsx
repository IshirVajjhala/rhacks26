import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "NutriScope - Nutrition Label Analyzer",
  description: "Analyze nutrition labels with evidence-grounded summaries and score-forward insights.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container main-content">{children}</main>
      </body>
    </html>
  );
}
