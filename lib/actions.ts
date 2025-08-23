"use server"

import { authenticateUser, createSession, recordLogin, clearSession } from "@/lib/auth"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"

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

  try {
    console.log("[v0] Tentative de connexion pour:", email.toString())

    const user = await authenticateUser(email.toString(), password.toString())

    if (!user) {
      console.log("[v0] Erreur d'authentification: Identifiants invalides")
      return { error: "Identifiants invalides" }
    }

    await createSession(user.id)
    await recordLogin(user.id)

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

  if (!email || !password || !fullName || !phone) {
    return { error: "Tous les champs sont requis" }
  }

  try {
    console.log("[v0] Tentative d'inscription pour:", email.toString())

    const hashedPassword = await bcrypt.hash(password.toString(), 10)

    const newUser = await prisma.user.create({
      data: {
        email: email.toString(),
        password: hashedPassword,
        name: fullName.toString(),
        role: role.toString(),
        phone: phone.toString(),
        username: email.toString(), // Using email as username for simplicity
        dateCreated: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        status: "active",
        permissions: [],
      },
    })

    await createSession(newUser.id)
    await recordLogin(newUser.id)

    console.log("[v0] Inscription réussie")
    return { success: "Compte créé avec succès." }
  } catch (error: any) {
    console.error("[v0] Erreur d'inscription:", error)
    if (error.code === "P2002") {
      return { error: "Cet email est déjà utilisé." }
    }
    return { error: "Erreur lors de l'inscription" }
  }
}

export async function signOut() {
  await clearSession()
  redirect("/")
}

export { signUp as signUpWithProfile }
