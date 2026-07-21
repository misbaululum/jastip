import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { LayoutClient } from "@/components/layout/layout-client"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://jastip.app"),
  title: {
    default: "Jastip Platform - Marketplace & SaaS Jasa Titip Aman",
    template: "%s | Jastip Platform",
  },
  description:
    "Platform jastip (jasa titip) aman dengan sistem escrow. Belanja dari mana saja, titip ke jastipper terpercaya. Sistem DP & Pelunasan transparan.",
  keywords: [
    "jastip",
    "jasa titip",
    "marketplace",
    "escrow",
    "rekber",
    "belanja online",
    "titip beli",
    "Indonesia",
  ],
  authors: [{ name: "Jastip Platform" }],
  creator: "Jastip Platform",
  publisher: "Jastip Platform",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Jastip Platform",
    title: "Jastip Platform - Jasa Titip Aman dengan Sistem Escrow",
    description:
      "Platform jastip (jasa titip) aman dengan sistem escrow. Belanja dari mana saja, titip ke jastipper terpercaya.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jastip Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jastip Platform - Jasa Titip Aman dengan Sistem Escrow",
    description:
      "Platform jastip (jasa titip) aman dengan sistem escrow. Belanja dari mana saja, titip ke jastipper terpercaya.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}