"use client"

import { cookies } from "next/headers"
import { SignJWT } from "jose"
import { demoUsers } from "./database"
import { useState, useEffect } from "react"

const COOKIE_NAME = "tukiya-session"
const alg = "HS256"

// Safe dev fallback to avoid crashes if NEXTAUTH_SECRET is unset locally.
function getSecret() {
  const secret = process.env.NEXTAUTH_SECRET || "development-secret-change-me"
  return new TextEncoder().encode(secret)
}

function safeJsonParse(jsonString: string | null): any {
  if (!jsonString || jsonString.trim() === "") {
    console.warn("[v0] JSON string is empty or null")
    return null
  }

  try {
    // Vérifier si le string commence par un caractère JSON valide
    const trimmed = jsonString.trim()
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[") && !trimmed.startsWith('"')) {
      console.warn("[v0] JSON string doesn't start with valid JSON character:", trimmed.substring(0, 50))
      return null
    }

    return JSON.parse(jsonString)
  } catch (error) {
    console.error("[v0] JSON.parse error:", error)
    console.error("[v0] Problematic JSON string:", jsonString.substring(0, 100))
    return null
  }
}

export type SessionPayload = {
  sub: string
  role: "admin" | "director" | "teacher" | "student"
  username: string
}

export async function getSession(): Promise<SessionPayload | null> {
  // Pour le middleware, utiliser une approche différente
  if (typeof window === "undefined" && typeof document === "undefined") {
    // Contexte serveur/middleware - utiliser localStorage simulé
    return null
  }

  // Contexte client - utiliser localStorage
  if (typeof window !== "undefined") {
    try {
      const sessionData = localStorage.getItem("tukiya-session")
      if (!sessionData) return null
      return safeJsonParse(sessionData)
    } catch {
      return null
    }
  }

  // Contexte serveur - utiliser cookies
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get(COOKIE_NAME)?.value
    if (!sessionCookie) return null
    return safeJsonParse(sessionCookie)
  } catch {
    return null
  }
}

export function createClientSession(user: any) {
  if (typeof window !== "undefined") {
    const sessionData = {
      sub: user.id,
      role: user.role,
      username: user.username,
      user: user,
    }
    localStorage.setItem("tukiya-session", JSON.stringify(sessionData))
    localStorage.setItem("currentUser", JSON.stringify(user))
  }
}

export async function createSession(payload: SessionPayload, maxAgeSeconds = 60 * 60 * 24 * 7) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime(`${maxAgeSeconds}s`)
    .sign(getSecret())

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: true,
    maxAge: maxAgeSeconds,
  })
}

export async function requireSession(roles?: SessionPayload["role"][]) {
  const session = await getSession()
  if (!session) {
    return { ok: false as const, error: "Unauthorized", status: 401 }
  }
  if (roles && !roles.includes(session.role)) {
    return { ok: false as const, error: "Forbidden", status: 403 }
  }
  return { ok: true as const, session }
}

export function authenticateUser(identifier: string, password: string) {
  return demoUsers.find(
    (user) => (user.username === identifier || user.email === identifier) && user.password === password,
  )
}

export async function recordLogin(userId: string) {
  try {
    const users = demoUsers.map((user) =>
      user.id === userId ? { ...user, lastLogin: new Date().toISOString() } : user,
    )
    if (typeof window !== "undefined") {
      localStorage.setItem("tukiya_users", JSON.stringify(users))
    }
  } catch {
    // ignore
  }
}

export async function clearSession() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("currentUser")
    localStorage.removeItem("currentAdmin")
    localStorage.removeItem("currentDirector")
    localStorage.removeItem("currentTeacher")
    localStorage.removeItem("currentStudent")
    localStorage.removeItem("tukiya-session")
  }

  try {
    const cookieStore = await cookies()
    cookieStore.set(COOKIE_NAME, "", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: true,
      maxAge: 0,
    })
  } catch {
    // ignore in client context
  }
}

export class AuthService {
  static authenticate(username: string, password: string) {
    return demoUsers.find(
      (user) => (user.username === username || user.email === username) && user.password === password,
    )
  }

  static getRouteForRole(role: string): string {
    switch (role) {
      case "admin":
        return "/admin-dashboard"
      case "director":
        return "/director-dashboard"
      case "teacher":
        return "/teacher-dashboard"
      case "student":
        return "/student-dashboard"
      default:
        return "/"
    }
  }

  static isValidRole(role: string): boolean {
    return ["admin", "director", "teacher", "student"].includes(role)
  }

  static getCurrentUser() {
    if (typeof window !== "undefined") {
      const userData = localStorage.getItem("currentUser")
      return userData ? safeJsonParse(userData) : null
    }
    return null
  }

  static logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser")
      localStorage.removeItem("currentAdmin")
      localStorage.removeItem("currentDirector")
      localStorage.removeItem("currentTeacher")
      localStorage.removeItem("currentStudent")
      localStorage.removeItem("tukiya-session")
    }
  }
}

// Re-export demoUsers for compatibility
export { demoUsers }

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = () => {
      try {
        const userData = localStorage.getItem("currentUser")
        if (userData) {
          const parsedUser = safeJsonParse(userData)
          if (parsedUser) {
            setUser(parsedUser)
          }
        }
      } catch (error) {
        console.error("[v0] Error checking auth:", error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  return { user, loading, isAuthenticated: !!user }
}
