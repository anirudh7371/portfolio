import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LanguageProvider } from "@/components/site/language-provider";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d11" },
  ],
};

export const metadata: Metadata = {
  title: "Anirudh Sharma · Software Engineer & AI Systems Builder",
  description:
    "Portfolio of Anirudh Sharma: Software Engineer, AI Systems Builder, and Independent Freelance Developer with 7+ clients served across full-stack web platforms, LLM/RAG pipelines, scientific interfaces, and cloud migrations.",
  openGraph: {
    title: "Anirudh Sharma · Software Engineer & AI Systems Builder",
    description:
      "Production software, applied AI systems, and independent client builds across full-stack web, scientific interfaces, and cloud infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} h-full`}>
      <body className="min-h-full antialiased">
        <noscript>
          <style>{`.spl-screen{display:none}.fc-card .fc-peek{translate:none;scale:none;opacity:1}`}</style>
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
