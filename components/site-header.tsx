"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { DarkModeToggle } from "./dark-mode-toggle"
import { GraduationCap, Shield, Users, BarChart3, LogOut, LogIn, Settings, Menu, X } from "lucide-react"

type CurrentUser = {
  name: string
  role: "admin" | "director" | "teacher" | "student"
  class?: string
  school?: string
}

function safeJsonParse(jsonString: string | null): any {
  if (!jsonString || jsonString.trim() === "") {
    return null
  }

  try {
    const trimmed = jsonString.trim()
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[") && !trimmed.startsWith('"')) {
      console.warn("[v0] Invalid JSON format in site-header:", trimmed.substring(0, 50))
      return null
    }

    return JSON.parse(jsonString)
  } catch (error) {
    console.error("[v0] JSON.parse error in site-header:", error)
    localStorage.removeItem("currentUser")
    return null
  }
}

export function SiteHeader() {
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem("currentUser")
      if (raw) {
        const parsedUser = safeJsonParse(raw)
        setUser(parsedUser)
      }
    } catch {
      setUser(null)
    }
  }, [])

  const logout = () => {
    document.cookie = "session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"

    localStorage.removeItem("currentUser")
    localStorage.removeItem("currentTeacher")
    localStorage.removeItem("currentDirector")
    localStorage.removeItem("currentAdmin")
    window.location.href = "/"
  }

  const navigationLinks = [
    {
      href: "/admin-dashboard",
      label: "Administration",
      icon: Shield,
      color: "text-red-600 hover:text-red-700",
    },
    {
      href: "/director-dashboard",
      label: "Directrice",
      icon: BarChart3,
      color: "text-purple-600 hover:text-purple-700",
    },
    {
      href: "/teacher-dashboard",
      label: "Enseignant",
      icon: Users,
      color: "text-blue-600 hover:text-blue-700",
    },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-neutral-900/80 shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="rounded-lg bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-600 p-2 text-white shadow-lg">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tukiya
              </span>
              <p className="text-xs font-bold text-transparent bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text tracking-wider">
                𝐆𝐀𝐁𝐎𝐍
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 text-sm lg:flex">
            {navigationLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${link.color} flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 font-medium`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              )
            })}
            {user && (user.role === "admin" || user.role === "director") && (
              <Link
                href="/admin-settings"
                className="text-orange-600 hover:text-orange-700 flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 font-medium"
              >
                <Settings className="h-4 w-4" />
                Réglages
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <DarkModeToggle />
          {user ? (
            <>
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="hover:bg-red-50 hover:border-red-200 hover:text-red-700 bg-transparent"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Déconnexion
              </Button>
            </>
          ) : (
            <Link href="/">
              <Button
                variant="outline"
                size="sm"
                className="hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 bg-transparent"
              >
                <LogIn className="mr-2 h-4 w-4" />
                Connexion
              </Button>
            </Link>
          )}

          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-white/95 backdrop-blur-md dark:bg-neutral-900/95">
          <nav className="px-4 py-4 space-y-2">
            {navigationLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${link.color} flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 font-medium`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  {link.label}
                </Link>
              )
            })}
            {user && (user.role === "admin" || user.role === "director") && (
              <Link
                href="/admin-settings"
                className="text-orange-600 hover:text-orange-700 flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Settings className="h-5 w-5" />
                Réglages
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
