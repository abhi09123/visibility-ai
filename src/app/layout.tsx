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

export const metadata: Metadata = {
  title: "AI Gustoov | Content Operating System for AI Search & SEO",
  description: "AI Gustoov generates, optimizes, and publishes blog content that ranks in Google, ChatGPT, Perplexity, and Gemini. The Content OS for SEO agencies.",
  metadataBase: new URL('https://gustoov.com'),
  openGraph: {
    title: 'AI Gustoov | Content Operating System for AI Search & SEO',
    description: 'Generate, optimize, and publish AI-powered blog content that ranks in Google AND AI search engines.',
    url: 'https://gustoov.com',
    siteName: 'AI Gustoov',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Gustoov | Content Operating System for AI Search & SEO',
    description: 'Generate, optimize, and publish AI-powered blog content that ranks in Google AND AI search engines.',
  },
  alternates: { canonical: 'https://gustoov.com' },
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
