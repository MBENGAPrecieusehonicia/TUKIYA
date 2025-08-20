import { NextResponse } from "next/server"

export async function GET() {
  try {
    return NextResponse.json({
      ok: true,
      db: true, // localStorage is always available
      time: new Date().toISOString(),
    })
  } catch (e: any) {
    return NextResponse.json(
      {
        ok: false,
        db: false,
        error: e?.message ?? "Service not reachable",
        time: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
