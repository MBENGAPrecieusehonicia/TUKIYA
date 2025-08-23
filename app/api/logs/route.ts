import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"

const systemLogs: any[] = []

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = Number(searchParams.get("limit") ?? 50)

    const logs = systemLogs.slice(-Math.min(Math.max(limit, 1), 200)).reverse()

    return NextResponse.json(logs)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const session = await getSession()

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const allowedRoles = ["admin", "director"]
  if (!allowedRoles.includes(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  try {
    const { userId, action, tableName, recordId, oldValues, newValues } = (await req.json()) as any

    const log = {
      id: Date.now().toString(),
      userId,
      action,
      tableName,
      recordId,
      oldValues,
      newValues,
      createdAt: new Date().toISOString(),
    }

    systemLogs.push(log)
    return NextResponse.json(log, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
