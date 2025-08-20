import { NextResponse } from "next/server"

export async function GET(req: Request) {
  try {
    // Retourner les données depuis localStorage côté client
    return NextResponse.json({ message: "API non disponible - utiliser localStorage" })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    return NextResponse.json({ message: "API non disponible - utiliser localStorage" })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
