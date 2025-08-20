import { fetchJson } from "@/lib/fetchJson"

export async function getStudents() {
  try {
    console.log("[v0] 🎓 Chargement des étudiants...")
    const data = await fetchJson("/api/students")
    console.log("[v0] ✅ Données reçues :", data)
    return data
  } catch (error) {
    console.error("[v0] ⚠️ Impossible de charger les étudiants :", error)
    return []
  }
}
