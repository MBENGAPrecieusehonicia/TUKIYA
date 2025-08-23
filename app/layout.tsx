import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AuthProvider } from "@/context/AuthContext"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tukiya - Système de Gestion Éducative",
  description: "Transmettre le savoir - Gestion scolaire Akournam 2 A",
  
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Global ResizeObserver error handler
              window.addEventListener("error", (e) => {
                if (e.message && e.message.includes("ResizeObserver loop completed with undelivered notifications")) {
                  e.stopImmediatePropagation();
                  return false;
                }
              });
              
              // Debounced ResizeObserver wrapper
              window.createDebouncedResizeObserver = function(callback, delay = 16) {
                let timeoutId;
                return new ResizeObserver((entries) => {
                  clearTimeout(timeoutId);
                  timeoutId = setTimeout(() => {
                    requestAnimationFrame(() => {
                      try {
                        callback(entries);
                      } catch (error) {
                        console.warn("[v0] ResizeObserver callback error:", error);
                      }
                    });
                  }, delay);
                });
              };
            `,
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}