import { NextResponse } from "next/server"
import { createSession, recordLogin, authenticateUser } from "@/lib/auth"

export async function POST(req: Request) {
  try {
    const { identifier, password } = (await req.json()) as { identifier: string; password: string }
    if (!identifier || !password) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 })
    }

    const user = authenticateUser(identifier, password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    await createSession({ sub: user.id, role: user.role, username: user.username })
    await recordLogin(user.id)

    return NextResponse.json({
      id: user.id,
      username: user.username,
      role: user.role,
      email: user.email,
      fullName: user.fullName,
      status: user.status,
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? "Server error" }, { status: 500 })
  }
}
