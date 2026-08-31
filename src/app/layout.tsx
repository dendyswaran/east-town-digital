import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { GridRules } from "@/components/GridRules"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "East Town Digital — Operational Software Studio",
  description: "We design and build the operational software companies run on.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-canvas text-body font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-headline focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <GridRules />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
