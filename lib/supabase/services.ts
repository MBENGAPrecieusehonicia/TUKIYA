import { createClient } from "./client"
import type { Database } from "./types"

type User = Database["public"]["Tables"]["users"]["Row"]
type Student = Database["public"]["Tables"]["students"]["Row"]
type Class = Database["public"]["Tables"]["classes"]["Row"]
type Teacher = Database["public"]["Tables"]["teachers"]["Row"]

export class SupabaseService {
  private supabase = createClient()

  async getUsers() {
    const { data, error } = await this.supabase.from("users").select("*").order("created_at", { ascending: false })

    if (error) throw error
    return data
  }

  async getStudents() {
    const { data, error } = await this.supabase
      .from("students")
      .select(`
        *,
        classes (
          id,
          name,
          level
        )
      `)
      .order("created_at", { ascending: false })

    if (error) throw error
    return data
  }

  async getClasses() {
    const { data, error } = await this.supabase
      .from("classes")
      .select(`
        *,
        teachers (
          id,
          name,
          email
        )
      `)
      .order("level", { ascending: true })

    if (error) throw error
    return data
  }

  async getTeachers() {
    const { data, error } = await this.supabase
      .from("teachers")
      .select(`
        *,
        classes (
          id,
          name,
          level
        )
      `)
      .order("created_at", { ascending: false })

    if (error) throw error
    return data
  }

  async getAttendance(date?: string) {
    let query = this.supabase.from("attendance").select(`
        *,
        students (
          id,
          first_name,
          last_name,
          classes (
            name,
            level
          )
        )
      `)

    if (date) {
      query = query.eq("date", date)
    }

    const { data, error } = await query.order("date", { ascending: false })

    if (error) throw error
    return data
  }

  async getEvaluations() {
    const { data, error } = await this.supabase
      .from("evaluations")
      .select(`
        *,
        students (
          id,
          first_name,
          last_name,
          classes (
            name,
            level
          )
        )
      `)
      .order("date", { ascending: false })

    if (error) throw error
    return data
  }

  async createUser(userData: Partial<User>) {
    const { data, error } = await this.supabase.from("users").insert([userData]).select().single()

    if (error) throw error
    return data
  }

  async updateUser(id: string, userData: Partial<User>) {
    const { data, error } = await this.supabase.from("users").update(userData).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  async deleteUser(id: string) {
    const { error } = await this.supabase.from("users").delete().eq("id", id)

    if (error) throw error
  }

  async createStudent(studentData: Partial<Student>) {
    const { data, error } = await this.supabase.from("students").insert([studentData]).select().single()

    if (error) throw error
    return data
  }

  async updateStudent(id: string, studentData: Partial<Student>) {
    const { data, error } = await this.supabase.from("students").update(studentData).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  async deleteStudent(id: string) {
    const { error } = await this.supabase.from("students").delete().eq("id", id)

    if (error) throw error
  }
}

export const supabaseService = new SupabaseService()
