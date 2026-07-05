import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Funeraria Huella Eterna | Admin Panel",
  description:
    "Servicios funerarios profesionales con dignidad, respeto y acompañamiento compasivo.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className={`min-h-full flex flex-col bg-background`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
