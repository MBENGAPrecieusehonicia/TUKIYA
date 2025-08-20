import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"

// Check if Supabase environment variables are available
export const isSupabaseConfigured =
  typeof process.env.NEXT_PUBLIC_SUPABASE_URL === "string" &&
  process.env.NEXT_PUBLIC_SUPABASE_URL.length > 0 &&
  typeof process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === "string" &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.length > 0

// Create a singleton instance of the Supabase client for Client Components
export const supabase = createClientComponentClient()

export const createClient = () => supabase

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: "admin" | "directeur" | "enseignant" | "etudiant"
          phone: string | null
          address: string | null
          date_of_birth: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role: "admin" | "directeur" | "enseignant" | "etudiant"
          phone?: string | null
          address?: string | null
          date_of_birth?: string | null
        }
        Update: {
          email?: string
          full_name?: string | null
          role?: "admin" | "directeur" | "enseignant" | "etudiant"
          phone?: string | null
          address?: string | null
          date_of_birth?: string | null
        }
      }
      students: {
        Row: {
          id: string
          first_name: string
          last_name: string
          date_of_birth: string
          place_of_birth: string | null
          gender: "M" | "F" | null
          class_id: string | null
          parent_name: string | null
          parent_phone: string | null
          parent_email: string | null
          address: string | null
          medical_info: string | null
          enrollment_date: string
          status: "active" | "inactive" | "transferred"
          created_at: string
          updated_at: string
        }
        Insert: {
          first_name: string
          last_name: string
          date_of_birth: string
          place_of_birth?: string | null
          gender?: "M" | "F" | null
          class_id?: string | null
          parent_name?: string | null
          parent_phone?: string | null
          parent_email?: string | null
          address?: string | null
          medical_info?: string | null
          enrollment_date?: string
          status?: "active" | "inactive" | "transferred"
        }
        Update: {
          first_name?: string
          last_name?: string
          date_of_birth?: string
          place_of_birth?: string | null
          gender?: "M" | "F" | null
          class_id?: string | null
          parent_name?: string | null
          parent_phone?: string | null
          parent_email?: string | null
          address?: string | null
          medical_info?: string | null
          enrollment_date?: string
          status?: "active" | "inactive" | "transferred"
        }
      }
    }
  }
}
