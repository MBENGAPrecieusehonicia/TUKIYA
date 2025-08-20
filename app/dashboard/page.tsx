"use client"

import { useAuth } from "@/context/AuthContext"
import { LogoutButton } from "@/components/logout-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Dashboard() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Accès non autorisé</CardTitle>
            <CardDescription>Veuillez vous connecter pour accéder au dashboard.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-green-800">Dashboard Tukiya</h1>
          <p className="text-yellow-700">École Publique Akournam 2 A - Année académique 2025-2026</p>
        </div>
        <LogoutButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bienvenue, {user.email}</CardTitle>
          <CardDescription>Votre session est active et sécurisée.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800">✅ Authentification réussie</h3>
              <p className="text-green-700 text-sm">Votre compte est connecté via Supabase sans erreurs JSON.parse.</p>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800">🎯 Système prêt</h3>
              <p className="text-blue-700 text-sm">
                L'application est maintenant prête pour l'intégration des rôles et fonctionnalités avancées.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
