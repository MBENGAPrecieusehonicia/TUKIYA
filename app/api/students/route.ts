import { NextResponse } from "next/server"

export async function GET(req: Request) {
  try {
    // Exemple : données d'étudiants gabonais
    const students = [
      { id: 1, name: "Mavoungou Jean-Baptiste", classe: "CP1" },
      { id: 2, name: "Ndong Clarisse", classe: "CP2" },
      { id: 3, name: "Obame Michel", classe: "CE1" },
      { id: 4, name: "Mintsa Marie-Claire", classe: "CE2" },
      { id: 5, name: "Nzigou Paul", classe: "CM1" },
      { id: 6, name: "Eyeghe Sylvie", classe: "CM2" },
    ]

    console.log("[v0] 📚 API /api/students - Retour de", students.length, "étudiants")

    // ⚡ Toujours renvoyer du JSON avec le bon Content-Type
    return NextResponse.json(students, {
      headers: {
        "Content-Type": "application/json",
      },
    })
  } catch (e: any) {
    console.error("[v0] ❌ Erreur API /api/students:", e)
    return NextResponse.json(
      { error: "Erreur lors du chargement des étudiants", details: e.message },
      { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    console.log("[v0] 📝 Création étudiant:", body)

    // Simuler la création d'un nouvel étudiant
    const newStudent = {
      id: Date.now(),
      name: body.name || "Nom manquant",
      classe: body.classe || "Non assigné",
    }

    return NextResponse.json(
      { message: "Étudiant créé avec succès", student: newStudent },
      { headers: { "Content-Type": "application/json" } },
    )
  } catch (e: any) {
    console.error("[v0] ❌ Erreur POST /api/students:", e)
    return NextResponse.json(
      { error: "Erreur lors de la création de l'étudiant", details: e.message },
      { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }
}
