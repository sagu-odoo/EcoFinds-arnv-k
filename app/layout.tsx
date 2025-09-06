import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "next-themes"
import { CartProvider } from "@/contexts/cart-context"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "EcoFinds - Sustainable Second-Hand Marketplace",
    template: "%s | EcoFinds",
  },
  description:
    "Discover amazing second-hand finds and shop sustainably. Join the circular economy with EcoFinds - where every purchase makes a positive environmental impact.",
  keywords: ["second-hand", "sustainable", "marketplace", "eco-friendly", "circular economy", "pre-owned", "vintage"],
  authors: [{ name: "EcoFinds Team" }],
  creator: "EcoFinds",
  publisher: "EcoFinds",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://ecofinds.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ecofinds.app",
    title: "EcoFinds - Sustainable Second-Hand Marketplace",
    description: "Discover amazing second-hand finds and shop sustainably. Join the circular economy with EcoFinds.",
    siteName: "EcoFinds",
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoFinds - Sustainable Second-Hand Marketplace",
    description: "Discover amazing second-hand finds and shop sustainably. Join the circular economy with EcoFinds.",
    creator: "@ecofinds",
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
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>
            <CartProvider>
              {children}
              <Toaster />
            </CartProvider>
          </Suspense>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
