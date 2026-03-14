import { Bebas_Neue, Syne, DM_Sans } from "next/font/google"
import type { Metadata } from "next"
import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import CustomCursor from "@/components/custom-cursor"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
})

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Alex Maven — Marketing Strategist",
  description:
    "Growth-obsessed marketing strategist turning brands into market leaders through data, creativity, and relentless execution.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`antialiased dark ${bebasNeue.variable} ${syne.variable} ${dmSans.variable}`}
    >
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
        >
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
