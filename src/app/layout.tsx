import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Runfla | Cocina de fusion - Buenos Aires",
  description: "Experiencia gastronomica de fusion. Palermo, Buenos Aires.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
