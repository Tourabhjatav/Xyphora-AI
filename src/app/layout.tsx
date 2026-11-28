import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "../components/theme-provider"
import { ConsentBanner } from "../components/consent-banner"
import { siteUrl } from "@/lib/site"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF9" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
}

export const metadata: Metadata = {
  // Basic Meta
  title: {
    default: "Xyphora AI | Custom Web Development & AI Engineering",
    template: "%s | Xyphora AI",
  },
  description: "Xyphora AI builds fast business websites, full-stack web applications, SaaS portals, and custom AI assistants in Next.js and TypeScript.",
  keywords: [
    "custom website development",
    "web application development",
    "Next.js web development agency",
    "full stack web development",
    "AI chatbot engineering",
    "SaaS dashboard development",
    "responsive UI UX design",
    "US standard website development",
    "business workflow automation",
    "customer portal development",
    "TypeScript React developers",
    "high performance websites",
  ],
  authors: [{ name: "Xyphora AI" }],
  creator: "Xyphora AI",
  publisher: "Xyphora AI",
  
  // URL
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  
  // Robots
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
  
  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Xyphora AI",
    title: "Xyphora AI | Custom Web Development & AI Engineering",
    description: "Fast business websites, full-stack web applications, SaaS portals, and custom AI assistants built in Next.js and TypeScript.",
  },
  
  // Twitter
  twitter: {
    card: "summary_large_image",
    title: "Xyphora AI | Custom Web Development & AI Engineering",
    description: "Fast business websites, full-stack web applications, SaaS portals, and custom AI assistants built in Next.js and TypeScript.",
  },
  
  // Category
  category: "technology",
  
  // Icons
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon-v2.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  
  // Other
  referrer: "origin-when-cross-origin",
  generator: "Next.js",
  applicationName: "Xyphora AI",
  appleWebApp: {
    capable: true,
    title: "Xyphora AI",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ConsentBanner />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
