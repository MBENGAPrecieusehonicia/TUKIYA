"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"

export default function AuthCallback() {
  const router = useRouter()
  const [message, setMessage] = useState("Finalisation de la connexion...")

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search)
        const code = urlParams.get("code")

        if (code) {
          const { data, error } = await supabase.auth.exchangeCodeForSession(code)

          if (error) {
            console.error("[v0] Auth callback error:", error)
            setMessage("❌ Erreur lors de la connexion")
            setTimeout(() => router.push("/auth?error=callback_error"), 2000)
            return
          }

          if (data.session) {
            setMessage("✅ Connexion réussie ! Redirection...")
            setTimeout(() => router.push("/dashboard"), 1000)
          }
        } else {
          const { data, error } = await supabase.auth.getSession()

          if (error || !data.session) {
            router.push("/auth")
            return
          }

          setMessage("✅ Session active ! Redirection...")
          setTimeout(() => router.push("/dashboard"), 1000)
        }
      } catch (error) {
        console.error("[v0] Callback handling error:", error)
        setMessage("❌ Erreur lors de la connexion")
        setTimeout(() => router.push("/auth?error=callback_error"), 2000)
      }
    }

    handleAuthCallback()
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-green-800 text-lg font-medium">{message}</p>
        <p className="text-yellow-700 text-sm mt-2">École Publique Akournam 2 A - Système Tukiya</p>
      </div>
    </div>
  )
}
