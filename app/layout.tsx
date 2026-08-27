import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Fitness Coach — Personalized Training & Nutrition",
  description:
    "Your AI-powered personal trainer. Photograph meals for instant macro breakdowns, get personalized multi-week workout plans, and receive real-time exercise form feedback.",
  keywords: ["AI fitness", "workout planner", "calorie tracker", "exercise form", "nutrition AI"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-obsidian text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}