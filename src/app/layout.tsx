import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/ui/motion-provider";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: profile.seo.title, template: `%s | ${profile.name}` },
  description: profile.seo.description,
  applicationName: profile.name,
  authors: [{ name: profile.fullName, url: profile.links.github }],
  creator: profile.fullName,
  keywords: [
    "Shubham Asbe",
    "Applied AI Engineer",
    "Machine Learning Engineer",
    "LLM applications",
    "AI agents",
    "RAG",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Pune",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: profile.seo.title,
    description: profile.seo.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b0d10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-lg bg-accent px-4 py-3 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
