import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { demoUsers } from "@/lib/database"

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ session: null }, { status: 200 })

  const user = demoUsers.find((u) => u.id === session.sub)

  if (!user) {
    return NextResponse.json({ session: null }, { status: 404 })
  }

  return NextResponse.json({
    session,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      status: user.status,
      lastLogin: user.lastLogin,
    },
  })
}
