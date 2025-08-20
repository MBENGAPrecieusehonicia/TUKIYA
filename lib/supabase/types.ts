export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          role: "admin" | "director" | "teacher" | "student"
          phone: string | null
          status: "active" | "inactive"
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          role: "admin" | "director" | "teacher" | "student"
          phone?: string | null
          status?: "active" | "inactive"
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: "admin" | "director" | "teacher" | "student"
          phone?: string | null
          status?: "active" | "inactive"
          created_at?: string
          updated_at?: string
        }
      }
      students: {
        Row: {
          id: string
          first_name: string
          last_name: string
          date_of_birth: string
          gender: "M" | "F"
          class_id: string
          parent_name: string
          parent_phone: string
          address: string
          medical_info: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          first_name: string
          last_name: string
          date_of_birth: string
          gender: "M" | "F"
          class_id: string
          parent_name: string
          parent_phone: string
          address: string
          medical_info?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          first_name?: string
          last_name?: string
          date_of_birth?: string
          gender?: "M" | "F"
          class_id?: string
          parent_name?: string
          parent_phone?: string
          address?: string
          medical_info?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      classes: {
        Row: {
          id: string
          name: string
          level: string
          teacher_id: string | null
          academic_year: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          level: string
          teacher_id?: string | null
          academic_year: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          level?: string
          teacher_id?: string | null
          academic_year?: string
          created_at?: string
          updated_at?: string
        }
      }
      teachers: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          specialization: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone: string
          specialization?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string
          specialization?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      attendance: {
        Row: {
          id: string
          student_id: string
          date: string
          status: "present" | "absent" | "late"
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          date: string
          status: "present" | "absent" | "late"
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          date?: string
          status?: "present" | "absent" | "late"
          notes?: string | null
          created_at?: string
        }
      }
      evaluations: {
        Row: {
          id: string
          student_id: string
          subject: string
          grade: number
          max_grade: number
          date: string
          trimester: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          subject: string
          grade: number
          max_grade: number
          date: string
          trimester: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          subject?: string
          grade?: number
          max_grade?: number
          date?: string
          trimester?: number
          notes?: string | null
          created_at?: string
        }
      }
    }
  }
}
