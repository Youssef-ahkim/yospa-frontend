import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import { LocaleProvider } from "@/i18n";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://yospa.ma").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "YoSpa — Logiciel de gestion pour Spas, Hammams & Centres de Bien-être au Maroc",
    template: "%s | YoSpa",
  },
  description:
    "Logiciel tout-en-un de gestion pour spas, hammams, instituts de beauté et centres de bien-être au Maroc : agenda des réservations, gestion multi-équipes, fichier clients, stock produits et caisse en MAD.",
  keywords: [
    "logiciel spa maroc",
    "gestion hammam",
    "agenda spa",
    "caisse spa MAD",
    "réservation massage",
    "logiciel institut de beauté maroc",
    "gestion centre bien-être",
    "YoSpa",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      "ppYJxVUlslJlNpBdhu1FFi7s5LRU3P54tbACX-OKlmw",
  },
  icons: {
    icon: "/favi.jpg",
    apple: "/favi.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <LocaleProvider>
          <AuthProvider>
            <ToastProvider>{children}</ToastProvider>
          </AuthProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}