import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ====================================================================
// SESSION PAYLOAD TYPE
// ====================================================================

export type SessionPayload = {
  sub: string;
  role: "admin" | "director" | "teacher" | "student";
  username: string;
};

// ====================================================================
// SERVER-SIDE AUTH FUNCTIONS (using JWT and cookies)
// ====================================================================

const secretKey = process.env.JWT_SECRET;
if (!secretKey) {
  throw new Error("JWT_SECRET is not set in the environment variables");
}
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    console.error("JWT Verification Error:", error);
    return null;
  }
}

export async function createSession(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new Error("User not found");
  }

  const role = user.role.toString().toLowerCase() as SessionPayload['role'];

  const payload: SessionPayload = {
    sub: user.id,
    role: role,
    username: user.firstName, // or username if you add it to the model
  };

  const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
  const session = await encrypt({ ...payload, expires });

  const cookieStore = await cookies();
  cookieStore.set("tukiya-session", session, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: "/",
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("tukiya-session")?.value;
  if (!sessionCookie) return null;
  return await decrypt(sessionCookie);
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return null;
  }

  const passwordsMatch = await bcrypt.compare(password, user.password);

  if (passwordsMatch) {
    return user;
  }

  return null;
}

export async function recordLogin(userId: string) {
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { updatedAt: new Date() }, // Assuming lastLogin should be updatedAt
    });
  } catch (error) {
    console.error("Failed to record login:", error);
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete('tukiya-session');
}
