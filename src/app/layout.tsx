import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { DashboardShell } from "@/components/DashboardShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { WorkspaceProvider } from "@/lib/workspace/context";

export const metadata: Metadata = {
  title: "Visibility AI | Content Operating System",
  description: "Modern content pipeline for AI and Search visibility.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <WorkspaceProvider>
            <DashboardShell>
              {children}
            </DashboardShell>
          </WorkspaceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
