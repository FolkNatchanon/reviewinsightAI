import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import {
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";

import { AnalysisProvider } from "@/contexts/analysis-context";
import { CategoryProvider } from "@/contexts/category-context";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReviewInsight AI",
  description:
    "AI-powered customer feedback analytics using Aspect-Based Sentiment Analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className} antialiased`}
      >
        <AnalysisProvider>
          <CategoryProvider>
            <SidebarProvider>
              <AppSidebar />

              <SidebarInset className="min-w-0">
                <AppHeader />

                <main className="flex-1 bg-slate-50 p-4 md:p-6 lg:p-8">
                  {children}
                </main>
              </SidebarInset>
            </SidebarProvider>
          </CategoryProvider>
        </AnalysisProvider>
      </body>
    </html>
  );
}