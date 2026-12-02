import { Geist, Geist_Mono, Inter, Noto_Sans } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils";
import { ModalProvider } from "@/components/context/Modalcontext";
import { ThemeHotkey } from "@/components/theme-hotkey";
import Modalmanager from "@/components/context/Modalmanager";
import { ThemeProvider } from "@wrksz/themes/next"

const notoSansHeading = Noto_Sans({ subsets: ['latin'], variable: '--font-heading' });

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable, notoSansHeading.variable)}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeHotkey />
          <ModalProvider>
            {children}
            <Modalmanager />
          </ModalProvider>
        </ThemeProvider>
      </body>

    </html>
  )
}
