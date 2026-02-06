import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "720 VISION - Agence Créative Multidisciplinaire",
  description: "Event • Publish • Design - Transformons vos idées en expériences mémorables",
  keywords: "720 vision, agence créative, event, publish, design, branding",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}