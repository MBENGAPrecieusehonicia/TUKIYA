"use server"

import { createServerActionClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

function safeErrorMessage(error: any): string {
  try {
    if (typeof error === "string") return error
    if (error && typeof error === "object" && error.message) {
      return error.message
    }
    return "Une erreur inattendue s'est produite"
  } catch {
    return "Erreur de connexion"
  }
}

export async function signIn(prevState: any, formData: FormData) {
  if (!formData) {
    return { error: "Données du formulaire manquantes" }
  }

  const email = formData.get("email")
  const password = formData.get("password")

  if (!email || !password) {
    return { error: "Email et mot de passe requis" }
  }

  const cookieStore = cookies()
  const supabase = createServerActionClient({ cookies: () => cookieStore })

  try {
    console.log("[v0] Tentative de connexion pour:", email.toString())

    const { error } = await supabase.auth.signInWithPassword({
      email: email.toString(),
      password: password.toString(),
    })

    if (error) {
      console.log("[v0] Erreur d'authentification Supabase:", error.message)
      return { error: error.message }
    }

    console.log("[v0] Connexion réussie")
    return { success: true }
  } catch (error) {
    console.error("[v0] Erreur de connexion:", error)
    return { error: "Erreur de connexion au serveur" }
  }
}

export async function signUp(prevState: any, formData: FormData) {
  if (!formData) {
    return { error: "Données du formulaire manquantes" }
  }

  const email = formData.get("email")
  const password = formData.get("password")
  const fullName = formData.get("full_name")
  const role = formData.get("role") || "enseignant"
  const phone = formData.get("phone")

  if (!email || !password) {
    return { error: "Email et mot de passe requis" }
  }

  const cookieStore = cookies()
  const supabase = createServerActionClient({ cookies: () => cookieStore })

  try {
    console.log("[v0] Tentative d'inscription pour:", email.toString())

    const { data, error } = await supabase.auth.signUp({
      email: email.toString(),
      password: password.toString(),
      options: {
        emailRedirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
          `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
      },
    })

    if (error) {
      console.log("[v0] Erreur d'authentification Supabase:", error.message)
      return { error: error.message }
    }

    console.log("[v0] Inscription réussie")
    return { success: "Vérifiez votre email pour confirmer votre compte." }
  } catch (error) {
    console.error("[v0] Erreur d'inscription:", error)
    return { error: "Erreur lors de l'inscription" }
  }
}

export async function signOut() {
  const cookieStore = cookies()
  const supabase = createServerActionClient({ cookies: () => cookieStore })

  await supabase.auth.signOut()
  redirect("/")
}

export { signUp as signUpWithProfile }
