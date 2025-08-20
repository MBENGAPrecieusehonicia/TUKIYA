"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { supabase } from "@/lib/supabaseClient"

type User = {
  id: string
  email: string
  role?: string
} | null

type AuthContextType = {
  user: User
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => ({ success: false }),
  signUp: async () => ({ success: false }),
  signOut: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null)
  const [loading, setLoading] = useState(true)

  const saveSessionToStorage = (session: any) => {
    if (typeof window !== "undefined" && session) {
      try {
        localStorage.setItem("tukiya_session", JSON.stringify(session))
        // Notifier les autres onglets
        window.dispatchEvent(
          new StorageEvent("storage", {
            key: "tukiya_session",
            newValue: JSON.stringify(session),
          }),
        )
      } catch (error) {
        console.warn("[v0] Erreur sauvegarde session:", error)
      }
    }
  }

  const removeSessionFromStorage = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("tukiya_session")
      // Notifier les autres onglets
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "tukiya_session",
          newValue: null,
        }),
      )
    }
  }

  const restoreSessionFromStorage = async () => {
    if (typeof window !== "undefined") {
      try {
        const storedSession = localStorage.getItem("tukiya_session")
        if (storedSession) {
          const session = JSON.parse(storedSession)
          await supabase.auth.setSession(session)
          return session
        }
      } catch (error) {
        console.warn("[v0] Erreur restauration session:", error)
        localStorage.removeItem("tukiya_session")
      }
    }
    return null
  }

  useEffect(() => {
    const initializeAuth = async () => {
      // Restaurer la session depuis localStorage
      const storedSession = await restoreSessionFromStorage()

      if (!storedSession) {
        // Vérifier la session Supabase
        const { data, error } = await supabase.auth.getSession()
        if (error) console.error("Erreur récupération session:", error.message)

        if (data?.session) {
          saveSessionToStorage(data.session)
          setUser(data.session.user ?? null)
        }
      } else {
        setUser(storedSession.user ?? null)
      }

      setLoading(false)
    }

    initializeAuth()

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        saveSessionToStorage(session)
        setUser(session.user ?? null)
      } else {
        removeSessionFromStorage()
        setUser(null)
      }
    })

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "tukiya_session") {
        if (e.newValue === null) {
          // Déconnexion dans un autre onglet
          setUser(null)
          supabase.auth.signOut()
        } else if (e.newValue) {
          // Connexion dans un autre onglet
          try {
            const session = JSON.parse(e.newValue)
            setUser(session.user ?? null)
          } catch (error) {
            console.warn("[v0] Erreur parsing session:", error)
          }
        }
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageChange)
    }

    return () => {
      subscription.subscription.unsubscribe()
      if (typeof window !== "undefined") {
        window.removeEventListener("storage", handleStorageChange)
      }
    }
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        return { success: false, error: error.message }
      }

      if (data.session) {
        saveSessionToStorage(data.session)
      }

      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message || "Erreur de connexion" }
    }
  }

  const signUp = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        return { success: false, error: error.message }
      }

      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message || "Erreur d'inscription" }
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    removeSessionFromStorage()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
