import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { CatalogProvider } from "@/presentation/context/CatalogContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "CelRed PRO | Catálogo Virtual de Celulares",
  description: "Explora nuestro catálogo virtual interactivo de teléfonos nuevos y seminuevos garantizados en Colombia. Compra directa por WhatsApp al +57 316 654 1275.",
  keywords: ["celulares", "iphone nuevo", "iphone seminuevo", "samsung s25 ultra", "tecno pova", "redmi", "colombia", "compra celular whatsapp"],
  authors: [{ name: "CelRed" }],
  openGraph: {
    title: "CelRed PRO | Catálogo Virtual de Celulares",
    description: "Catálogo interactivo con los últimos modelos de celulares nuevos y seminuevos. ¡Pide el tuyo directamente por WhatsApp!",
    type: "website",
    locale: "es_CO",
    siteName: "CelRed PRO",
  },
  twitter: {
    card: "summary_large_image",
    title: "CelRed PRO | Catálogo Virtual de Celulares",
    description: "Catálogo interactivo con los últimos modelos de celulares nuevos y seminuevos.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} dark`}
      style={{ colorScheme: 'dark' }}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <CatalogProvider>
          {children}
        </CatalogProvider>
      </body>
    </html>
  );
}
