import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateAge(dateOfBirth: string): number {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}

export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function formatPhoneNumber(phone: string): string {
  // Format Gabonese phone numbers
  const cleaned = phone.replace(/\D/g, "")
  if (cleaned.length === 8) {
    return `+241 ${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 6)} ${cleaned.slice(6, 8)}`
  }
  return phone
}

export function generatePassword(length = 8): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let password = ""
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

export function getGradeColor(grade: number, maxGrade: number): string {
  const percentage = (grade / maxGrade) * 100
  if (percentage >= 80) return "text-green-600"
  if (percentage >= 60) return "text-blue-600"
  if (percentage >= 40) return "text-orange-600"
  return "text-red-600"
}

export function getAttendanceColor(status: string): string {
  switch (status) {
    case "present":
      return "text-green-600 bg-green-50"
    case "absent":
      return "text-red-600 bg-red-50"
    case "late":
      return "text-orange-600 bg-orange-50"
    default:
      return "text-gray-600 bg-gray-50"
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^\+241\s?\d{2}\s?\d{2}\s?\d{2}\s?\d{2}$/
  return phoneRegex.test(phone)
}

export function safeJsonParse(jsonString: string | null): any {
  if (!jsonString || jsonString.trim() === "") {
    return null
  }

  try {
    const trimmed = jsonString.trim()
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[") && !trimmed.startsWith('"')) {
      console.warn("[v0] Invalid JSON format:", trimmed.substring(0, 50))
      return null
    }

    return JSON.parse(jsonString)
  } catch (error) {
    console.error("[v0] JSON.parse error:", error)
    console.error("[v0] Problematic JSON string:", jsonString.substring(0, 100))
    return null
  }
}

export function cleanCorruptedStorage(): void {
  if (typeof window === "undefined") return

  const keysToCheck = ["currentUser", "tukiya-session", "tukiya_users", "attendanceHistory", "tukiya_settings"]

  keysToCheck.forEach((key) => {
    try {
      const value = localStorage.getItem(key)
      if (value && !safeJsonParse(value)) {
        console.warn(`[v0] Removing corrupted localStorage key: ${key}`)
        localStorage.removeItem(key)
      }
    } catch (error) {
      console.error(`[v0] Error checking localStorage key ${key}:`, error)
      localStorage.removeItem(key)
    }
  })
}

export function safeLocalStorageGet(key: string): any {
  if (typeof window === "undefined") return null

  try {
    const value = localStorage.getItem(key)
    return safeJsonParse(value)
  } catch (error) {
    console.error(`[v0] Error reading localStorage key ${key}:`, error)
    localStorage.removeItem(key)
    return null
  }
}

export function safeLocalStorageSet(key: string, value: any): boolean {
  if (typeof window === "undefined") return false

  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error(`[v0] Error setting localStorage key ${key}:`, error)
    return false
  }
}

export interface FetchJsonOptions extends RequestInit {
  timeout?: number
}

export interface FetchJsonResponse<T = any> {
  data: T | null
  error: string | null
  status: number
  statusText: string
}

export async function fetchJson<T = any>(url: string, options: FetchJsonOptions = {}): Promise<FetchJsonResponse<T>> {
  const { timeout = 10000, ...fetchOptions } = options

  try {
    console.log(`[v0] fetchJson: ${fetchOptions.method || "GET"} ${url}`)

    // Créer un AbortController pour le timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    console.log(`[v0] fetchJson response: ${response.status} ${response.statusText}`)
    console.log(`[v0] fetchJson content-type: ${response.headers.get("content-type")}`)

    // Lire la réponse brute
    const rawText = await response.text()
    console.log(`[v0] fetchJson raw response (first 200 chars):`, rawText.substring(0, 200))

    // Gérer les réponses vides (204 No Content, etc.)
    if (response.status === 204 || rawText.trim() === "") {
      return {
        data: null,
        error: null,
        status: response.status,
        statusText: response.statusText,
      }
    }

    // Vérifier le Content-Type
    const contentType = response.headers.get("content-type") || ""
    if (!contentType.includes("application/json")) {
      console.warn(`[v0] fetchJson: Expected JSON but got ${contentType}`)
      return {
        data: null,
        error: `Expected JSON response but got ${contentType}. Response: ${rawText.substring(0, 100)}`,
        status: response.status,
        statusText: response.statusText,
      }
    }

    // Tenter de parser le JSON
    let parsedData: T
    try {
      parsedData = JSON.parse(rawText)
    } catch (parseError) {
      console.error("[v0] fetchJson JSON.parse error:", parseError)
      console.error("[v0] fetchJson problematic response:", rawText)
      return {
        data: null,
        error: `JSON parsing failed: ${parseError instanceof Error ? parseError.message : "Unknown error"}. Raw response: ${rawText.substring(0, 100)}`,
        status: response.status,
        statusText: response.statusText,
      }
    }

    // Vérifier si la réponse indique une erreur
    if (!response.ok) {
      const errorMessage =
        typeof parsedData === "object" && parsedData && "message" in parsedData
          ? (parsedData as any).message
          : `HTTP ${response.status}: ${response.statusText}`

      return {
        data: null,
        error: errorMessage,
        status: response.status,
        statusText: response.statusText,
      }
    }

    return {
      data: parsedData,
      error: null,
      status: response.status,
      statusText: response.statusText,
    }
  } catch (error) {
    console.error("[v0] fetchJson network error:", error)

    if (error instanceof Error && error.name === "AbortError") {
      return {
        data: null,
        error: `Request timeout after ${timeout}ms`,
        status: 0,
        statusText: "Timeout",
      }
    }

    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown network error",
      status: 0,
      statusText: "Network Error",
    }
  }
}

export async function fetchSupabase<T = any>(
  endpoint: string,
  options: FetchJsonOptions = {},
): Promise<FetchJsonResponse<T>> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return {
      data: null,
      error: "Supabase configuration missing",
      status: 0,
      statusText: "Configuration Error",
    }
  }

  const url = `${supabaseUrl}${endpoint}`
  const headers = {
    "Content-Type": "application/json",
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    ...options.headers,
  }

  return fetchJson<T>(url, { ...options, headers })
}
