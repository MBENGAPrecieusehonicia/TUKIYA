"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DatabaseService } from "@/lib/database"
import { Database, Upload, Download, CheckCircle, AlertCircle } from "lucide-react"
import { safeJsonParse } from "@/lib/utils"

export function DatabaseMigration() {
  const [migrationStatus, setMigrationStatus] = useState<"idle" | "migrating" | "success" | "error">("idle")
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState("")

  const handleMigration = async () => {
    setMigrationStatus("migrating")
    setProgress(0)
    setMessage("Début de la migration...")

    try {
      setProgress(25)
      setMessage("Migration des utilisateurs...")

      await DatabaseService.migrateFromLocalStorage()

      setProgress(75)
      setMessage("Finalisation...")

      setProgress(100)
      setMessage("Migration terminée avec succès!")
      setMigrationStatus("success")
    } catch (error) {
      console.error("Erreur de migration:", error)
      setMessage("Erreur lors de la migration: " + (error as Error).message)
      setMigrationStatus("error")
    }
  }

  const exportToJSON = () => {
    const users = safeJsonParse(localStorage.getItem("users")) || []
    const attendance = safeJsonParse(localStorage.getItem("attendanceHistory")) || {}

    const exportData = {
      users,
      attendance,
      exportDate: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `akournam2a-backup-${new Date().toISOString().split("T")[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            Migration vers Base de Données
          </CardTitle>
          <CardDescription>Transférez vos données du stockage local vers Supabase</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {migrationStatus === "migrating" && (
            <div className="space-y-2">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-gray-600">{message}</p>
            </div>
          )}

          {migrationStatus === "success" && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                Migration terminée avec succès! Vos données sont maintenant dans Supabase.
              </AlertDescription>
            </Alert>
          )}

          {migrationStatus === "error" && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-4">
            <Button
              onClick={handleMigration}
              disabled={migrationStatus === "migrating"}
              className="flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              {migrationStatus === "migrating" ? "Migration..." : "Migrer vers Supabase"}
            </Button>

            <Button variant="outline" onClick={exportToJSON} className="flex items-center gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Exporter en JSON
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configuration Supabase</CardTitle>
          <CardDescription>Variables d'environnement nécessaires</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm">
            <p>NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase</p>
            <p>NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_anonyme</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
