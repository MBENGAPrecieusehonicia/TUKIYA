"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  loadSettings,
  saveSettings,
  resetSettings,
  exportSettings,
  importSettings,
  type TukiyaSettings,
  DEFAULT_SETTINGS,
} from "@/lib/settings"
import { safeJsonParse } from "@/lib/utils"
import { AlertCircle, CheckCircle2, Shield, Settings, Upload, Download, Undo2, Sparkles } from "lucide-react"

function useAuthGuard() {
  const [role, setRole] = useState<"admin" | "director" | "teacher" | "student" | null>(null)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("currentUser")
      if (!raw) return
      const u = safeJsonParse(raw)
      if (u) {
        setRole(u.role)
      }
    } catch {
      setRole(null)
    }
  }, [])
  return role
}

export default function AdminSettingsPage() {
  const role = useAuthGuard()
  const [settings, setSettings] = useState<TukiyaSettings>(DEFAULT_SETTINGS)
  const [status, setStatus] = useState<null | { type: "success" | "error"; msg: string }>(null)
  const fileRef = useRef<HTMLInputElement | null>(null)

  const canAccess = useMemo(() => role === "admin" || role === "director", [role])

  useEffect(() => {
    setSettings(loadSettings())
  }, [])

  const handleSave = () => {
    saveSettings(settings)
    setStatus({ type: "success", msg: "Réglages enregistrés." })
    setTimeout(() => setStatus(null), 2500)
  }

  const handleReset = () => {
    resetSettings()
    setSettings(loadSettings())
    setStatus({ type: "success", msg: "Réglages réinitialisés aux valeurs par défaut." })
    setTimeout(() => setStatus(null), 2500)
  }

  const handleExport = () => {
    const data = exportSettings()
    const blob = new Blob([data], { type: "application/json;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "tukiya-settings.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (file: File) => {
    try {
      const text = await file.text()
      const imported = importSettings(text)
      setSettings(imported)
      setStatus({ type: "success", msg: "Réglages importés et appliqués." })
    } catch (e: any) {
      setStatus({ type: "error", msg: e?.message || "Échec d'importation." })
    } finally {
      setTimeout(() => setStatus(null), 3000)
    }
  }

  if (!canAccess) {
    return (
      <div className="mx-auto max-w-2xl p-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-500" />
              Accès restreint
            </CardTitle>
            <CardDescription>Seuls l’administrateur et la directrice peuvent modifier les réglages.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Connectez-vous avec un compte Administrateur (admin.system) ou Directrice (mme.changaut) depuis la page
              d’accueil.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Règles & Réglages</h1>
          <p className="text-sm text-muted-foreground">Paramétrez les règles globales de la plateforme Tukiya.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Exporter JSON
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) handleImport(f)
              if (fileRef.current) fileRef.current.value = ""
            }}
          />
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            <Upload className="mr-2 h-4 w-4" />
            Importer JSON
          </Button>
          <Button variant="outline" onClick={handleReset}>
            <Undo2 className="mr-2 h-4 w-4" />
            Réinitialiser
          </Button>
          <Button onClick={handleSave}>
            <Settings className="mr-2 h-4 w-4" />
            Enregistrer
          </Button>
        </div>
      </div>

      {status && (
        <div
          className={`mb-4 flex items-center gap-2 rounded-md border p-3 text-sm ${
            status.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <span>{status.msg}</span>
        </div>
      )}

      <Tabs defaultValue="evaluation" className="space-y-6">
        <TabsList>
          <TabsTrigger value="evaluation">Évaluations</TabsTrigger>
          <TabsTrigger value="attendance">Assiduité</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="calendar">Calendrier</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
        </TabsList>

        <TabsContent value="evaluation">
          <Card>
            <CardHeader>
              <CardTitle>Règles d’évaluation</CardTitle>
              <CardDescription>Barème, paliers et seuils de réussite.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <Label>Seuil de réussite (/20)</Label>
                  <Input
                    type="number"
                    min={0}
                    max={20}
                    value={settings.evaluation.successThresholdOutOf20}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        evaluation: {
                          ...settings.evaluation,
                          successThresholdOutOf20: Number(e.target.value),
                        },
                      })
                    }
                  />
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-medium">Paliers</h4>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        evaluation: { ...settings.evaluation, levels: DEFAULT_SETTINGS.evaluation.levels },
                      })
                    }
                  >
                    Réinitialiser paliers
                  </Button>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
                  {settings.evaluation.levels.map((lvl, idx) => (
                    <div key={lvl.name} className="rounded-md border p-3">
                      <Label className="mb-2 block">{lvl.name}</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Min:</span>
                        <Input
                          type="number"
                          min={0}
                          max={20}
                          value={lvl.minScore}
                          onChange={(e) => {
                            const next = [...settings.evaluation.levels]
                            next[idx] = { ...lvl, minScore: Number(e.target.value) }
                            setSettings({ ...settings, evaluation: { ...settings.evaluation, levels: next } })
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Règles d’assiduité</CardTitle>
              <CardDescription>Présence, retards et justificatifs.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <Label>Retard après (minutes)</Label>
                <Input
                  type="number"
                  min={0}
                  value={settings.attendance.lateAfterMinutes}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      attendance: { ...settings.attendance, lateAfterMinutes: Number(e.target.value) },
                    })
                  }
                />
              </div>
              <div>
                <Label>Délai justificatif (jours)</Label>
                <Input
                  type="number"
                  min={0}
                  value={settings.attendance.justifyWindowDays}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      attendance: { ...settings.attendance, justifyWindowDays: Number(e.target.value) },
                    })
                  }
                />
              </div>
              <div>
                <Label>Absences non justifiées max/trimestre</Label>
                <Input
                  type="number"
                  min={0}
                  value={settings.attendance.maxUnexcusedAbsencesPerTrimester}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      attendance: {
                        ...settings.attendance,
                        maxUnexcusedAbsencesPerTrimester: Number(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="allow-non-school"
                  checked={settings.attendance.allowAttendanceOnNonSchoolDays}
                  onCheckedChange={(checked) =>
                    setSettings({
                      ...settings,
                      attendance: { ...settings.attendance, allowAttendanceOnNonSchoolDays: Boolean(checked) },
                    })
                  }
                />
                <Label htmlFor="allow-non-school" className="cursor-pointer">
                  Autoriser la prise d’appel les jours non scolaires
                </Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions">
          <Card>
            <CardHeader>
              <CardTitle>Permissions par rôle</CardTitle>
              <CardDescription>Contrôlez qui peut faire quoi sur Tukiya.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg border p-4">
                <h4 className="mb-3 font-medium">Enseignant</h4>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <ToggleLine
                    label="Créer des évaluations"
                    checked={settings.permissions.teacher.canCreateEvaluation}
                    onChange={(checked) =>
                      setSettings({
                        ...settings,
                        permissions: {
                          ...settings.permissions,
                          teacher: { ...settings.permissions.teacher, canCreateEvaluation: checked },
                        },
                      })
                    }
                  />
                  <ToggleLine
                    label="Modifier ses évaluations"
                    checked={settings.permissions.teacher.canEditOwnEvaluation}
                    onChange={(checked) =>
                      setSettings({
                        ...settings,
                        permissions: {
                          ...settings.permissions,
                          teacher: { ...settings.permissions.teacher, canEditOwnEvaluation: checked },
                        },
                      })
                    }
                  />
                  <ToggleLine
                    label="Modifier les évaluations des autres"
                    checked={settings.permissions.teacher.canEditOthersEvaluation}
                    onChange={(checked) =>
                      setSettings({
                        ...settings,
                        permissions: {
                          ...settings.permissions,
                          teacher: { ...settings.permissions.teacher, canEditOthersEvaluation: checked },
                        },
                      })
                    }
                  />
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <h4 className="mb-3 font-medium">Directrice</h4>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <ToggleLine
                    label="Créer des utilisateurs"
                    checked={settings.permissions.director.canCreateUser}
                    onChange={(checked) =>
                      setSettings({
                        ...settings,
                        permissions: {
                          ...settings.permissions,
                          director: { ...settings.permissions.director, canCreateUser: checked },
                        },
                      })
                    }
                  />
                  <ToggleLine
                    label="Supprimer des utilisateurs"
                    checked={settings.permissions.director.canDeleteUser}
                    onChange={(checked) =>
                      setSettings({
                        ...settings,
                        permissions: {
                          ...settings.permissions,
                          director: { ...settings.permissions.director, canDeleteUser: checked },
                        },
                      })
                    }
                  />
                  <ToggleLine
                    label="Modifier toutes les données"
                    checked={settings.permissions.director.canEditAll}
                    onChange={(checked) =>
                      setSettings({
                        ...settings,
                        permissions: {
                          ...settings.permissions,
                          director: { ...settings.permissions.director, canEditAll: checked },
                        },
                      })
                    }
                  />
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <h4 className="mb-3 font-medium">Administrateur</h4>
                <ToggleLine
                  label="Accès complet"
                  checked={settings.permissions.admin.fullAccess}
                  onChange={(checked) =>
                    setSettings({
                      ...settings,
                      permissions: { ...settings.permissions, admin: { fullAccess: checked } },
                    })
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar">
          <Card>
            <CardHeader>
              <CardTitle>Calendrier scolaire</CardTitle>
              <CardDescription>Jours ouvrables, clôture des trimestres et fuseau.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="md:col-span-2">
                <Label>Jours ouvrables</Label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7">
                  {(["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const).map((d) => (
                    <DayToggle
                      key={d}
                      day={d}
                      checked={settings.calendar.workingDays.includes(d)}
                      onChange={(checked) => {
                        const set = new Set(settings.calendar.workingDays)
                        if (checked) set.add(d)
                        else set.delete(d)
                        setSettings({
                          ...settings,
                          calendar: {
                            ...settings.calendar,
                            workingDays: Array.from(set) as TukiyaSettings["calendar"]["workingDays"],
                          },
                        })
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <Label>Fuseau horaire</Label>
                <Select
                  value={settings.calendar.timezone}
                  onValueChange={(v) => setSettings({ ...settings, calendar: { ...settings.calendar, timezone: v } })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Africa/Libreville">Africa/Libreville</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                    <SelectItem value="Africa/Douala">Africa/Douala</SelectItem>
                    <SelectItem value="Africa/Abidjan">Africa/Abidjan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="auto-close"
                  checked={settings.calendar.autoCloseTrimesters}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, calendar: { ...settings.calendar, autoCloseTrimesters: checked } })
                  }
                />
                <Label htmlFor="auto-close" className="cursor-pointer">
                  Clôture automatique des trimestres
                </Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Sécurité</CardTitle>
              <CardDescription>Paramètres liés aux mots de passe et sessions.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <Label>Longueur minimale du mot de passe</Label>
                <Input
                  type="number"
                  min={4}
                  value={settings.security.passwordMinLength}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      security: { ...settings.security, passwordMinLength: Number(e.target.value) },
                    })
                  }
                />
              </div>
              <div>
                <Label>Durée de session (minutes)</Label>
                <Input
                  type="number"
                  min={5}
                  value={settings.security.sessionTimeoutMinutes}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      security: { ...settings.security, sessionTimeoutMinutes: Number(e.target.value) },
                    })
                  }
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="strong-pass"
                  checked={settings.security.requireStrongPassword}
                  onCheckedChange={(checked) =>
                    setSettings({
                      ...settings,
                      security: { ...settings.security, requireStrongPassword: checked },
                    })
                  }
                />
                <Label htmlFor="strong-pass" className="cursor-pointer">
                  Exiger un mot de passe fort
                </Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle>Branding</CardTitle>
              <CardDescription>Nom du site, slogan et couleur principale.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <Label>Nom du site</Label>
                <Input
                  value={settings.branding.siteName}
                  onChange={(e) =>
                    setSettings({ ...settings, branding: { ...settings.branding, siteName: e.target.value } })
                  }
                />
              </div>
              <div>
                <Label>Slogan</Label>
                <Input
                  value={settings.branding.slogan}
                  onChange={(e) =>
                    setSettings({ ...settings, branding: { ...settings.branding, slogan: e.target.value } })
                  }
                />
              </div>
              <div>
                <Label>Couleur principale (hex)</Label>
                <Input
                  value={settings.branding.primaryColor}
                  onChange={(e) =>
                    setSettings({ ...settings, branding: { ...settings.branding, primaryColor: e.target.value } })
                  }
                />
              </div>
              <div className="md:col-span-3">
                <div className="mt-2 flex items-center gap-3 rounded-md border p-3">
                  <div
                    className="h-8 w-8 rounded-md border"
                    style={{ backgroundColor: settings.branding.primaryColor }}
                    aria-label="Aperçu couleur"
                    title="Aperçu de la couleur"
                  />
                  <div className="text-sm text-muted-foreground">
                    <Sparkles className="mr-1 inline h-4 w-4" />
                    Aperçu de la couleur principale
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ToggleLine({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-md border p-3">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  )
}

function DayToggle({
  day,
  checked,
  onChange,
}: {
  day: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun"
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  const map: Record<typeof day, string> = {
    mon: "Lun",
    tue: "Mar",
    wed: "Mer",
    thu: "Jeu",
    fri: "Ven",
    sat: "Sam",
    sun: "Dim",
  }
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`rounded-md border px-3 py-2 text-sm ${
        checked ? "border-blue-200 bg-blue-50 text-blue-700" : "text-muted-foreground hover:bg-muted"
      }`}
      aria-pressed={checked}
    >
      {map[day]}
    </button>
  )
}
