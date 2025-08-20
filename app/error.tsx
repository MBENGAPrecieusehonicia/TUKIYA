"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("App Error:", error)
  }, [error])

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-3xl font-bold">Une erreur est survenue</h1>
      <p className="mb-6 text-muted-foreground">
        {error.message || "Veuillez réessayer. Si le problème persiste, contactez l’administrateur."}
      </p>
      <div className="flex gap-3">
        <Button onClick={() => reset()}>Réessayer</Button>
        <Button variant="outline" onClick={() => (window.location.href = "/")}>
          Retour à l’accueil
        </Button>
      </div>
    </div>
  )
}
