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

export const metadata: Metadata = {
  title: "Monserratenses x el mundo | Colegio Monserrat",
  description: "Descubrí las historias, anécdotas y reflexiones de egresados del Colegio Monserrat distribuidos por todo el mundo. Conocé qué están haciendo hoy y qué significó el Monse en sus vidas.",
  keywords: "Colegio Monserrat, egresados, monserratenses, historias, comunidad global",
  authors: [{ name: "Colegio Monserrat" }],
  openGraph: {
    title: "Monserratenses x el mundo",
    description: "Historias de egresados del Colegio Monserrat alrededor del mundo",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
