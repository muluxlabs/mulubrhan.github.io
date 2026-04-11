import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mulubrhan Legesse - Full-Stack Developer & Software Engineer",
  description:
    "Portfolio of Mulubrhan Legesse — Software Engineer specializing in AI, SaaS, ERP Implementation, and Full-Stack Web Development. Ethiopian-born, India-educated innovator.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Script
          src="https://platform.linkedin.com/badges/js/profile.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  )
}
