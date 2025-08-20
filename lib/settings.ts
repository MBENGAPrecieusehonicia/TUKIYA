// Central Settings for Tukiya (client-first persistence)

export type EvaluationRules = {
  successThresholdOutOf20: number
  levels: Array<{ name: "Très Bien" | "Bien" | "Assez Bien" | "Passable" | "Insuffisant"; minScore: number }>
}

export type AttendanceRules = {
  lateAfterMinutes: number
  justifyWindowDays: number
  maxUnexcusedAbsencesPerTrimester: number
  allowAttendanceOnNonSchoolDays: boolean
}

export type RolePermissions = {
  teacher: {
    canCreateEvaluation: boolean
    canEditOwnEvaluation: boolean
    canEditOthersEvaluation: boolean
  }
  director: {
    canCreateUser: boolean
    canDeleteUser: boolean
    canEditAll: boolean
  }
  admin: {
    fullAccess: boolean
  }
}

export type CalendarRules = {
  workingDays: Array<"mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun">
  autoCloseTrimesters: boolean
  timezone: string
}

export type SecurityRules = {
  passwordMinLength: number
  sessionTimeoutMinutes: number
  requireStrongPassword: boolean
}

export type Branding = {
  siteName: string
  slogan: string
  primaryColor: string
}

export type TukiyaSettings = {
  evaluation: EvaluationRules
  attendance: AttendanceRules
  permissions: RolePermissions
  calendar: CalendarRules
  security: SecurityRules
  branding: Branding
  version: string
  updatedAt: string
}

export const DEFAULT_SETTINGS: TukiyaSettings = {
  evaluation: {
    successThresholdOutOf20: 10,
    levels: [
      { name: "Très Bien", minScore: 16 },
      { name: "Bien", minScore: 14 },
      { name: "Assez Bien", minScore: 12 },
      { name: "Passable", minScore: 10 },
      { name: "Insuffisant", minScore: 0 },
    ],
  },
  attendance: {
    lateAfterMinutes: 15,
    justifyWindowDays: 7,
    maxUnexcusedAbsencesPerTrimester: 5,
    allowAttendanceOnNonSchoolDays: false,
  },
  permissions: {
    teacher: {
      canCreateEvaluation: true,
      canEditOwnEvaluation: true,
      canEditOthersEvaluation: false,
    },
    director: {
      canCreateUser: true,
      canDeleteUser: true,
      canEditAll: true,
    },
    admin: {
      fullAccess: true,
    },
  },
  calendar: {
    workingDays: ["mon", "tue", "wed", "thu", "fri"],
    autoCloseTrimesters: true,
    timezone: "Africa/Libreville",
  },
  security: {
    passwordMinLength: 6,
    sessionTimeoutMinutes: 60,
    requireStrongPassword: false,
  },
  branding: {
    siteName: "Tukiya",
    slogan: "Transmettre le Savoir",
    primaryColor: "#6d28d9", // purple-700
  },
  version: "1.0.0",
  updatedAt: new Date().toISOString(),
}

const STORAGE_KEY = "tukiya_settings"

export function loadSettings(): TukiyaSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      // ensure shape compatibility
      version: parsed.version || DEFAULT_SETTINGS.version,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: TukiyaSettings) {
  if (typeof window === "undefined") return
  const data = { ...settings, updatedAt: new Date().toISOString() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function resetSettings() {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...DEFAULT_SETTINGS, updatedAt: new Date().toISOString() }))
}

export function exportSettings(): string {
  const data = loadSettings()
  return JSON.stringify(data, null, 2)
}

export function importSettings(json: string): TukiyaSettings {
  try {
    const obj = JSON.parse(json)
    // Basic validation
    if (!obj || typeof obj !== "object") throw new Error("Format invalide")
    const merged: TukiyaSettings = {
      ...DEFAULT_SETTINGS,
      ...obj,
      evaluation: { ...DEFAULT_SETTINGS.evaluation, ...obj.evaluation },
      attendance: { ...DEFAULT_SETTINGS.attendance, ...obj.attendance },
      permissions: {
        teacher: { ...DEFAULT_SETTINGS.permissions.teacher, ...(obj.permissions?.teacher || {}) },
        director: { ...DEFAULT_SETTINGS.permissions.director, ...(obj.permissions?.director || {}) },
        admin: { ...DEFAULT_SETTINGS.permissions.admin, ...(obj.permissions?.admin || {}) },
      },
      calendar: { ...DEFAULT_SETTINGS.calendar, ...obj.calendar },
      security: { ...DEFAULT_SETTINGS.security, ...obj.security },
      branding: { ...DEFAULT_SETTINGS.branding, ...obj.branding },
      version: obj.version || DEFAULT_SETTINGS.version,
      updatedAt: new Date().toISOString(),
    }
    saveSettings(merged)
    return merged
  } catch (e: any) {
    throw new Error(e?.message || "Échec de l'importation des réglages")
  }
}
