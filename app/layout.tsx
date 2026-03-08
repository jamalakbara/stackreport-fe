import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StackReport - Marketing Metrics Dashboard",
    template: "%s | StackReport",
  },
  description: "Unified marketing metrics dashboard for Meta and TikTok advertising campaigns. Track spend, ROAS, impressions, and campaign performance in one place.",
  keywords: ["marketing dashboard", "meta ads", "tiktok ads", "ROAS", "advertising analytics", "campaign metrics"],
  authors: [{ name: "StackReport Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "StackReport",
    title: "StackReport - Marketing Metrics Dashboard",
    description: "Unified marketing metrics dashboard for Meta and TikTok advertising campaigns",
  },
  twitter: {
    card: "summary_large_image",
    title: "StackReport - Marketing Metrics Dashboard",
    description: "Unified marketing metrics dashboard for Meta and TikTok advertising campaigns",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
