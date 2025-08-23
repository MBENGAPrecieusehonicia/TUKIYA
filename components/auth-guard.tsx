"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AuthService } from "@/hooks/useAuth";

interface AuthGuardProps {
  children: React.ReactNode
  requiredRoles?: string[]
  fallbackRoute?: string
}

export function AuthGuard({ children, requiredRoles, fallbackRoute = "/" }: AuthGuardProps) {
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      try {
        console.log("[v0] AuthGuard: Checking authentication...")
        const user = AuthService.getCurrentUser()
        console.log("[v0] AuthGuard: Current user:", user)

        if (!user) {
          console.log("[v0] AuthGuard: No user found, redirecting to login")
          router.push(fallbackRoute)
          return
        }

        if (requiredRoles && !requiredRoles.includes(user.role)) {
          console.log("[v0] AuthGuard: User role not authorized:", user.role, "Required:", requiredRoles)
          const redirectRoute = AuthService.getRouteForRole(user.role)
          console.log("[v0] AuthGuard: Redirecting to appropriate dashboard:", redirectRoute)
          router.push(redirectRoute)
          return
        }

        console.log("[v0] AuthGuard: User authorized:", user.role)
        setIsAuthorized(true)
      } catch (error) {
        console.error("[v0] AuthGuard: Auth check error:", error)
        router.push(fallbackRoute)
      } finally {
        setIsLoading(false)
      }
    }

    const timer = setTimeout(checkAuth, 100)
    return () => clearTimeout(timer)
  }, [requiredRoles, fallbackRoute, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Vérification des permissions...</p>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-destructive mb-2">Accès refusé</h2>
          <p className="text-muted-foreground">Vous n'avez pas les permissions nécessaires.</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}