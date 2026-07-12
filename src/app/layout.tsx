import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://pish-business-os.vercel.app"),
  title: {
    default: "PISH Business OS | Demo Ejecutiva",
    template: "%s | PISH Business OS",
  },
  description:
    "Propuesta de plataforma integral para conectar clientes, mascotas, ventas, Shopify, WhatsApp, inventario, producción, reportes e inteligencia artificial.",
  applicationName: "PISH Business OS",
  authors: [
    {
      name: "SOLINT Business Systems",
    },
  ],
  creator: "SOLINT Business Systems",
  publisher: "SOLINT Business Systems",
  keywords: [
    "PISH",
    "PISH Business OS",
    "ERP",
    "CRM mascotas",
    "Shopify",
    "WhatsApp Business",
    "inventario",
    "producción",
    "business intelligence",
    "inteligencia artificial",
    "SOLINT ONE",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: "PISH Business OS",
    title: "PISH Business OS | Demo Ejecutiva",
    description:
      "Una plataforma moderna para conectar clientes, mascotas, ventas, Shopify, WhatsApp, inventario, producción, reportes y PISH AI.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "PISH Business OS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PISH Business OS | Demo Ejecutiva",
    description:
      "Una plataforma integral para conectar la operación comercial y operativa de PISH.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08111f" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
