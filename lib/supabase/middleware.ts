import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  const res = NextResponse.next()

  // Create a Supabase client configured to use cookies
  const supabase = createMiddlewareClient(
    { req: request, res },
    // NOTE: The `!` asserts that the environment variables are defined.
    { supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!, supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! }
  )

  // Check if this is an auth callback
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")

  if (code) {
    // Exchange the code for a session
    await supabase.auth.exchangeCodeForSession(code)
    // Redirect to home page after successful auth
    return NextResponse.redirect(new URL("/", request.url))
  }

  // Refresh session if expired - required for Server Components
  await supabase.auth.getSession()

  // Check if this is an auth route
  const isAuthRoute =
    request.nextUrl.pathname.startsWith("/auth/login") ||
    request.nextUrl.pathname.startsWith("/auth/sign-up") ||
    request.nextUrl.pathname === "/auth/callback"

  // Get user session
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // If user is not signed in and trying to access protected route
  if (!session && !isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  // If user is signed in and trying to access auth routes, redirect to appropriate dashboard
  if (session && isAuthRoute && request.nextUrl.pathname !== "/auth/callback") {
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", session.user.id).single()

    const url = request.nextUrl.clone()
    if (profile?.role === "admin") {
      url.pathname = "/admin-dashboard"
    } else if (profile?.role === "directrice") {
      url.pathname = "/director-dashboard"
    } else if (profile?.role === "enseignant") {
      url.pathname = "/teacher-dashboard"
    } else {
      url.pathname = "/teacher-dashboard" // Default fallback
    }
    return NextResponse.redirect(url)
  }

  // Role-based access control for protected routes
  if (session && !isAuthRoute) {
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", session.user.id).single()

    if (profile) {
      const pathname = request.nextUrl.pathname
      const role = profile.role

      // Check role permissions
      if (pathname.startsWith("/admin-dashboard") && role !== "admin") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/login"
        url.searchParams.set("error", "unauthorized")
        return NextResponse.redirect(url)
      }
      if (pathname.startsWith("/director-dashboard") && role !== "directrice") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/login"
        url.searchParams.set("error", "unauthorized")
        return NextResponse.redirect(url)
      }
      if (pathname.startsWith("/teacher-dashboard") && role !== "enseignant") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/login"
        url.searchParams.set("error", "unauthorized")
        return NextResponse.redirect(url)
      }
    }
  }

  return res
}
