import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "LearnHub — Student Dashboard",
  description: "Track your courses, progress, and learning activity.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-zinc-950 text-zinc-100">
        <SidebarLayout>{children}</SidebarLayout>
      </body>
    </html>
  )
}
