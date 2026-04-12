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
import { AuthProvider } from "@/lib/auth/context";
import { WorkspaceProvider } from "@/lib/workspace/context";
import { AuthGuard } from "@/components/AuthGuard";
import { GustoovAnalytics } from "@/components/GustoovAnalytics";

export const metadata: Metadata = {
  title: {
    default: 'AI Gustoov | Content Operating System for AI Search & SEO',
    template: '%s | AI Gustoov',
  },
  description: 'AI Gustoov generates, optimizes, and publishes blog content that ranks in Google, ChatGPT, Perplexity, and Gemini. The Content OS for SEO agencies.',
  metadataBase: new URL('https://gustoov.com'),
  verification: {
    google: '1zYQETcVq3eiyn0wbgm7jjUblsHgdXRPukycmsoz6X8',
  },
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
        <GustoovAnalytics />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <AuthProvider>
            <AuthGuard>
              {children}
            </AuthGuard>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
