import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto } from "next/font/google"
import "./globals.css"
import PerformanceMonitor from "@/components/performance-monitor"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
})

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
  preload: true,
})

export const metadata: Metadata = {
  title: "Total Print Solutions - Your Trusted Printing Partner",
  description:
    "Premium printing services for businesses and individuals across India. Offset printing, digital printing, corporate printing, and more.",
  keywords: "printing services, offset printing, digital printing, corporate printing, India, Noida",
  authors: [{ name: "Total Print Solutions" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Total Print Solutions - Your Trusted Printing Partner",
    description: "Premium printing services for businesses and individuals across India",
    url: "https://totalprintsolutions.com",
    siteName: "Total Print Solutions",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Total Print Solutions - Premium Printing Services",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Total Print Solutions - Your Trusted Printing Partner",
    description: "Premium printing services for businesses and individuals across India",
    images: ["/og-image.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/hero-bg.jpg" />
        <meta name="theme-color" content="#e63946" />
      </head>
      <body className="font-sans">
        {children}
        <PerformanceMonitor />
      </body>
    </html>
  )
}
