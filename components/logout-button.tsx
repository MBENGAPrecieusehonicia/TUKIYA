"use client"

import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const { signOut, user } = useAuth()

  if (!user) return null

  return (
    <Button onClick={signOut} variant="outline" className="text-red-600 border-red-600 hover:bg-red-50 bg-transparent">
      Se déconnecter
    </Button>
  )
}
