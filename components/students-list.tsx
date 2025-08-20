"use client"

import { useEffect, useState } from "react"
import { getStudents } from "@/lib/getStudents"

interface Student {
  id: number
  name: string
  classe: string
}

export default function StudentsList() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      try {
        setLoading(true)
        setError(null)
        const result = await getStudents()
        setStudents(result || [])
      } catch (err) {
        console.error("[v0] Erreur chargement étudiants:", err)
        setError("Impossible de charger les étudiants")
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-4 bg-gray-200 rounded w-32"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded">
        <h1 className="text-xl font-bold text-red-800 mb-2">Erreur</h1>
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4 text-gray-800">Liste des apprenants ({students.length})</h1>
      {students.length === 0 ? (
        <p className="text-gray-500">Aucun étudiant trouvé</p>
      ) : (
        <ul className="space-y-2">
          {students.map((student) => (
            <li
              key={student.id}
              className="p-3 bg-white border border-gray-200 rounded shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="font-medium">{student.name}</span>
              <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">{student.classe}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
