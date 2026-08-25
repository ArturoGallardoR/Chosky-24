import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono, Montserrat } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chosky 24 — Oscar Jiménez Bautista | Diseñador Multimedia",
  description:
    "Portafolio de Chosky 24 — Oscar Jiménez Bautista. 10+ años en branding, motion graphics, video, fotografía y marketing digital. Guadalajara. Disponible para proyectos con ventas y reclutadores.",
  keywords: [
    "Chosky 24",
    "Oscar Jimenez",
    "Diseñador Multimedia",
    "Motion Graphics",
    "Branding",
    "Guadalajara",
    "Portafolio",
  ],
  openGraph: {
    title: "Chosky 24 — Oscar Jiménez Bautista",
    description:
      "Diseñador Multimedia con 10+ años en branding, motion & video. De Guadalajara para el mundo.",
    type: "website",
    locale: "es_MX",
  },
  metadataBase: new URL("https://chosky24.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${syne.variable} ${space.variable} ${mono.variable} ${montserrat.variable} h-full`}>
      <body className="min-h-full bg-[#0C0C11] text-[#FBF7FC] antialiased selection:bg-[#F80080] selection:text-white">
        {children}
      </body>
    </html>
  );
}
