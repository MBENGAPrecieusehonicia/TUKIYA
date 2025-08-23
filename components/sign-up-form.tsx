"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"

function SubmitButton({ isSubmitting }: { isSubmitting: boolean }) {
  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-medium rounded-lg h-[60px]"
    >
      {isSubmitting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Inscription...
        </>
      ) : (
        "Créer le compte"
      )}
    </Button>
  )
}

export default function SignUpForm() {
  const { signUp } = useAuth()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [role, setRole] = useState<string>("")

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(event.currentTarget)
    const full_name = formData.get("full_name") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const phone = formData.get("phone") as string

    if (!full_name || !email || !password || !role) {
      setError("Veuillez remplir tous les champs obligatoires.")
      setIsSubmitting(false)
      return
    }

    const result = await signUp({ full_name, email, password, role, phone })

    if (result.error) {
      setError(result.error)
      setIsSubmitting(false)
    } else {
      // En cas de succès, rediriger vers la page d'accueil
      router.push("/")
    }
  }

  return (
    <div className="w-full max-w-md space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-white">𝐆𝐀𝐁𝐎𝐍</h1>
        <h2 className="text-2xl font-semibold text-white">Créer un compte</h2>
        <p className="text-lg text-gray-300">Rejoignez le système éducatif</p>
        <p className="text-sm text-yellow-400 font-medium">UNION - TRAVAIL - JUSTICE</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-300 px-4 py-3 rounded-md">{error}</div>
        )}

        <div className="space-y-4">
           <div className="space-y-2">
            <label htmlFor="full_name" className="block text-sm font-medium text-gray-300">
              Nom complet
            </label>
            <Input
              id="full_name"
              name="full_name"
              type="text"
              placeholder="Votre nom complet"
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="votre@email.com"
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Mot de passe
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              className="bg-white/10 border-white/20 text-white"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="role" className="block text-sm font-medium text-gray-300">
              Rôle
            </label>
            <Select name="role" value={role} onValueChange={setRole} required>
              <SelectTrigger className="bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Sélectionnez votre rôle" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="admin">Administrateur</SelectItem>
                <SelectItem value="directrice">Directrice</SelectItem>
                <SelectItem value="enseignant">Enseignant</SelectItem>
                <SelectItem value="apprenant">Apprenant</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-300">
              Téléphone
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+241 XX XX XX XX"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
          </div>
        </div>

        <SubmitButton isSubmitting={isSubmitting} />

        <div className="text-center text-gray-300">
          Déjà un compte ?{" "}
          <Link href="/auth" className="text-yellow-400 hover:underline font-medium">
            Se connecter
          </Link>
        </div>
      </form>
    </div>
  )
}