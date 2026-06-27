import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Funeraria Huella Eterna",
  description:
    "Servicios funerarios profesionales con dignidad, respeto y acompañamiento compasivo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className={`min-h-full flex flex-col bg-background`}>
        <Navbar />
        <main className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 mt-20 flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
