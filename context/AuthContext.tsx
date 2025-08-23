"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation";
import { AuthService, createClientSession } from "@/hooks/useAuth";
import fetchJson from "@/lib/fetchJson"

type User = {
  id: string
  email: string
  role?: string
  username?: string
} | null

interface SignUpData {
  email: string;
  password: string;
  full_name: string;
  role: string;
  phone?: string;
}

type AuthContextType = {
  user: User
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (data: SignUpData) => Promise<{ success: boolean; error?: string, message?: string }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => ({ success: false, error: "Not implemented" }),
  signUp: async () => ({ success: false, error: "Not implemented" }),
  signOut: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter();

  useEffect(() => {
    const checkUser = () => {
      const currentUser = AuthService.getCurrentUser()
      if (currentUser) {
        setUser(currentUser)
      }
      setLoading(false)
    }
    checkUser()
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const response = await fetchJson("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: email, password }),
      })

      if (response.error) {
        return { success: false, error: response.message || "Erreur de connexion" }
      }
      
      const loggedInUser = response;
      setUser(loggedInUser)
      createClientSession(loggedInUser);

      if (loggedInUser.role) {
        const redirectRoute = AuthService.getRouteForRole(loggedInUser.role);
        router.push(redirectRoute);
      } else {
        router.push("/dashboard");
      }

      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message || "Une erreur inattendue est survenue" }
    }
  }

  const signUp = async (data: SignUpData) => {
    try {
      const response = await fetchJson("/api/users", { // Assuming this is the endpoint for creating users
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.error) {
        return { success: false, error: response.message || "Erreur d'inscription" };
      }

      return { success: true, message: response.message };
    } catch (error: any) {
      return { success: false, error: error.message || "Une erreur inattendue est survenue" };
    }
  };

  const signOut = async () => {
    try {
      router.push('/auth'); // Redirect to login page first
      await fetchJson("/api/auth/logout", {
          method: "POST",
      });
    } catch (error) {
        console.error("Erreur lors de la déconnexion:", error);
    } finally {
        AuthService.logout()
        setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)