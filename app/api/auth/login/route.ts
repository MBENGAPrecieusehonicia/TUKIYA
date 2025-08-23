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
  } catch (error: unknown) {
    // Log the full error for debugging purposes on the server
    console.error("[API_LOGIN_ERROR]", error);

    let errorMessage = "An unexpected error occurred during login.";
    let statusCode = 500;

    // Handle specific known errors to provide better feedback
    if (error instanceof Error) {
      if (error.message.includes("JWT_SECRET")) {
        errorMessage = "Authentication configuration error. Please contact support.";
        // Log a more specific message for the administrator
        console.error("Missing or invalid JWT_SECRET environment variable.");
      } else if (error.message.includes("database connection")) {
        errorMessage = "Service temporarily unavailable. Please try again later.";
        statusCode = 503; // Service Unavailable
      }
      // In a non-development environment, you might not want to expose other generic error messages
      else if (process.env.NODE_ENV !== 'production') {
        errorMessage = error.message;
      }
    }

    // Return a structured error response
    return NextResponse.json(
      { 
        error: errorMessage,
        details: error instanceof Error && process.env.NODE_ENV === 'development' ? error.toString() : undefined
      },
      { status: statusCode }
    );
  }
}
