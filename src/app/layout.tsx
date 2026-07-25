import type { Metadata, Viewport } from "next"
import "./globals.css"
import ServiceWorkerRegister from "./sw-register"

export const metadata: Metadata = {
  title: "MAINS Lite — Multi-AI Dispatch",
  description: "Unified chat dispatch for OpenAI, Anthropic, Gemini, and Groq — bring your own keys.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/favicon-32.png",
    apple: "/icons/icon-192.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#070B0F",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-gray-950">
      <body className="min-h-screen bg-gray-950">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  )
}
