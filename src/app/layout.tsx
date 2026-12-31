import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/layout/SiteChrome";
import { SITE_URL } from "@/lib/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: true,
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Letras Bonitas — Generador de estilos Unicode",
  description:
    "Convierte tu texto en letras bonitas al instante. Más de 300 estilos Unicode para copiar y pegar.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.webp", type: "image/webp" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Letras Bonitas para Copiar y Pegar — 300+ Estilos Gratis",
    description:
      "Generador de letras bonitas con 300+ estilos Unicode. Escribe, copia y pega en Instagram, TikTok, WhatsApp y juegos.",
    siteName: "LetrasBonitas",
    locale: "es_ES",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Letras Bonitas para Copiar y Pegar — 300+ Estilos Gratis",
    description:
      "Generador de letras bonitas con 300+ estilos Unicode. Escribe, copia y pega en Instagram, TikTok, WhatsApp y juegos.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "google-adsense-account": "ca-pub-8533423398703198",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8533423398703198"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
