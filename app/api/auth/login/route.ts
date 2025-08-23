import { NextResponse } from "next/server";
import { createSession, recordLogin, authenticateUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { identifier, password } = (await req.json()) as {
      identifier: string;
      password: string;
    };
    if (!identifier || !password) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
    }

    const user = await authenticateUser(identifier, password);

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Create a session for the user
    await createSession(user.id);

    // Record the login
    await recordLogin(user.id);

    const responsePayload = {
      id: user.id,
      username: user.firstName,
      role: user.role.toString().toLowerCase(),
      email: user.email,
      fullName: `${user.firstName} ${user.lastName}`,
    };

    return NextResponse.json(responsePayload);
  } catch (e: any) {
    console.error("Login API Error:", e);
    return NextResponse.json(
      { error: e.message ?? "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
