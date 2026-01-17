import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
});

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata: Metadata = {
  title: { 
    default: "Locaeo Blog - Fiscalité LMNP & Location Meublée", 
    template: "%s | Locaeo Blog" 
  },
  description: "Le blog de référence pour la fiscalité LMNP. Guides pratiques, simulateur fiscal gratuit et glossaire complet pour optimiser votre investissement locatif meublé.",
  keywords: ["LMNP", "fiscalité LMNP", "location meublée", "amortissement LMNP", "micro-BIC", "régime réel", "déclaration LMNP", "simulateur LMNP"],
  authors: [{ name: "Locaeo" }],
  creator: "Locaeo",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://blog-locaeo.fr",
    siteName: "Locaeo Blog",
    title: "Locaeo Blog - Fiscalité LMNP & Location Meublée",
    description: "Le blog de référence pour la fiscalité LMNP. Guides pratiques, simulateur fiscal gratuit et glossaire complet.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Locaeo Blog - Fiscalité LMNP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Locaeo Blog - Fiscalité LMNP & Location Meublée",
    description: "Le blog de référence pour la fiscalité LMNP.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-white text-midnight min-h-screen`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
