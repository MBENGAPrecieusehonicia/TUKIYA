"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AuthGuard } from "@/components/auth-guard"
import {
  Users,
  BookOpen,
  Calendar,
  Home,
  LogOut,
  Save,
  UserCheck,
  UserX,
  AlertCircle,
  CheckCircle,
  CalendarDays,
} from "lucide-react"
import Link from "next/link"

// Calendrier scolaire gabonais 2025-2026
const schoolCalendar = {
  academicYear: "2025-2026",

  // Vacances et jours fériés (format YYYY-MM-DD)
  holidays: [
    // Vacances de fin d'année 2024 (prolongées en 2025)
    "2025-01-01", // Jour de l'An
    "2025-01-02",
    "2025-01-03",

    // Vacances de février 2025
    "2025-02-10",
    "2025-02-11",
    "2025-02-12",
    "2025-02-13",
    "2025-02-14",
    "2025-02-17",
    "2025-02-18",
    "2025-02-19",
    "2025-02-20",
    "2025-02-21",

    // Fête nationale gabonaise
    "2025-03-12", // Fête nationale

    // Vacances de Pâques 2025
    "2025-04-14",
    "2025-04-15",
    "2025-04-16",
    "2025-04-17",
    "2025-04-18",
    "2025-04-21",
    "2025-04-22",
    "2025-04-23",
    "2025-04-24",
    "2025-04-25",

    // Fête du travail
    "2025-05-01", // Fête du travail

    // Grandes vacances 2025 (Juillet-Août)
    "2025-07-01",
    "2025-07-02",
    "2025-07-03",
    "2025-07-04",
    "2025-07-07",
    "2025-07-08",
    "2025-07-09",
    "2025-07-10",
    "2025-07-11",
    "2025-07-14",
    "2025-07-15",
    "2025-07-16",
    "2025-07-17",
    "2025-07-18",
    "2025-07-21",
    "2025-07-22",
    "2025-07-23",
    "2025-07-24",
    "2025-07-25",
    "2025-07-28",
    "2025-07-29",
    "2025-07-30",
    "2025-07-31",
    "2025-08-01",
    "2025-08-04",
    "2025-08-05",
    "2025-08-06",
    "2025-08-07",
    "2025-08-08",
    "2025-08-11",
    "2025-08-12",
    "2025-08-13",
    "2025-08-14",
    "2025-08-15",
    "2025-08-18",
    "2025-08-19",
    "2025-08-20",
    "2025-08-21",
    "2025-08-22",
    "2025-08-25",
    "2025-08-26",
    "2025-08-27",
    "2025-08-28",
    "2025-08-29",

    // Fête de l'indépendance
    "2025-08-17", // Fête de l'indépendance (pendant les vacances)

    // Toussaint
    "2025-11-01", // Toussaint

    // Vacances de Noël 2025
    "2025-12-16",
    "2025-12-17",
    "2025-12-18",
    "2025-12-19",
    "2025-12-22",
    "2025-12-23",
    "2025-12-24",
    "2025-12-25", // Noël
    "2025-12-26",
    "2025-12-29",
    "2025-12-30",
    "2025-12-31",

    // Début 2026
    "2026-01-01", // Jour de l'An
    "2026-01-02",
    "2026-01-05",
    "2026-01-06",
    "2026-01-07",
    "2026-01-08",
    "2026-01-09",

    // Vacances de février 2026
    "2026-02-09",
    "2026-02-10",
    "2026-02-11",
    "2026-02-12",
    "2026-02-13",
    "2026-02-16",
    "2026-02-17",
    "2026-02-18",
    "2026-02-19",
    "2026-02-20",

    // Fête nationale 2026
    "2026-03-12", // Fête nationale

    // Vacances de Pâques 2026
    "2026-03-30",
    "2026-03-31",
    "2026-04-01",
    "2026-04-02",
    "2026-04-03",
    "2026-04-06",
    "2026-04-07",
    "2026-04-08",
    "2026-04-09",
    "2026-04-10",

    // Fête du travail 2026
    "2026-05-01", // Fête du travail

    // Grandes vacances 2026 (fin d'année scolaire)
    "2026-07-01",
    "2026-07-02",
    "2026-07-03",
    "2026-07-06",
    "2026-07-07",
    "2026-07-08",
    "2026-07-09",
    "2026-07-10",
    "2026-07-13",
    "2026-07-14",
    "2026-07-15",
    "2026-07-16",
    "2026-07-17",
    "2026-07-20",
    "2026-07-21",
    "2026-07-22",
    "2026-07-23",
    "2026-07-24",
    "2026-07-27",
    "2026-07-28",
    "2026-07-29",
    "2026-07-30",
    "2026-07-31",
  ],

  // Périodes scolaires 2025-2026
  terms: [
    {
      name: "1er Trimestre",
      start: "2025-09-01", // Rentrée scolaire septembre 2025
      end: "2025-12-13", // Fin avant vacances de Noël
      color: "bg-blue-500",
      description: "Rentrée scolaire - Évaluations de début d'année",
    },
    {
      name: "2ème Trimestre",
      start: "2026-01-12", // Reprise après vacances de Noël
      end: "2026-03-27", // Fin avant vacances de Pâques
      color: "bg-green-500",
      description: "Consolidation des acquis - Évaluations intermédiaires",
    },
    {
      name: "3ème Trimestre",
      start: "2026-04-13", // Reprise après vacances de Pâques
      end: "2026-06-26", // Fin d'année scolaire
      color: "bg-purple-500",
      description: "Finalisation du programme - Évaluations finales",
    },
  ],

  // Événements spéciaux
  specialEvents: [
    {
      date: "2025-09-01",
      name: "Rentrée Scolaire",
      type: "important",
      description: "Début de l'année académique 2025-2026",
    },
    {
      date: "2025-10-15",
      name: "Conseil de Classe 1er Trimestre",
      type: "academic",
      description: "Évaluation des élèves - 1er trimestre",
    },
    {
      date: "2025-12-13",
      name: "Fin 1er Trimestre",
      type: "academic",
      description: "Remise des bulletins du 1er trimestre",
    },
    {
      date: "2026-01-12",
      name: "Reprise 2ème Trimestre",
      type: "important",
      description: "Retour des vacances de Noël",
    },
    {
      date: "2026-02-28",
      name: "Conseil de Classe 2ème Trimestre",
      type: "academic",
      description: "Évaluation des élèves - 2ème trimestre",
    },
    {
      date: "2026-03-27",
      name: "Fin 2ème Trimestre",
      type: "academic",
      description: "Remise des bulletins du 2ème trimestre",
    },
    {
      date: "2026-04-13",
      name: "Reprise 3ème Trimestre",
      type: "important",
      description: "Retour des vacances de Pâques",
    },
    {
      date: "2026-06-15",
      name: "Examens Finaux",
      type: "exam",
      description: "Période d'examens de fin d'année",
    },
    {
      date: "2026-06-26",
      name: "Fin d'Année Scolaire",
      type: "important",
      description: "Clôture de l'année académique 2025-2026",
    },
  ],

  // Jours fériés gabonais fixes
  nationalHolidays: [
    { date: "01-01", name: "Jour de l'An" },
    { date: "03-12", name: "Fête Nationale" },
    { date: "05-01", name: "Fête du Travail" },
    { date: "08-17", name: "Fête de l'Indépendance" },
    { date: "11-01", name: "Toussaint" },
    { date: "12-25", name: "Noël" },
  ],
}

// Fonction pour vérifier si une date est un jour ouvrable scolaire
const isSchoolDay = (date) => {
  const dateStr = date.toISOString().split("T")[0]
  const dayOfWeek = date.getDay() // 0 = dimanche, 1 = lundi, ..., 6 = samedi

  // Vérifier si c'est un weekend
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return false
  }

  // Vérifier si c'est un jour férié ou de vacances
  if (schoolCalendar.holidays.includes(dateStr)) {
    return false
  }

  // Vérifier si c'est dans une période scolaire
  const isInTerm = schoolCalendar.terms.some((term) => {
    return dateStr >= term.start && dateStr <= term.end
  })

  return isInTerm
}

// Fonction pour obtenir le trimestre actuel
const getCurrentTerm = (date) => {
  const dateStr = date.toISOString().split("T")[0]

  for (const term of schoolCalendar.terms) {
    if (dateStr >= term.start && dateStr <= term.end) {
      return {
        ...term,
        isActive: true,
      }
    }
  }

  // Vérifier si on est entre les trimestres
  const sortedTerms = [...schoolCalendar.terms].sort((a, b) => a.start.localeCompare(b.start))

  for (let i = 0; i < sortedTerms.length - 1; i++) {
    if (dateStr > sortedTerms[i].end && dateStr < sortedTerms[i + 1].start) {
      return {
        name: `Vacances entre ${sortedTerms[i].name} et ${sortedTerms[i + 1].name}`,
        isActive: false,
        color: "bg-orange-500",
      }
    }
  }

  return {
    name: "Hors période scolaire",
    isActive: false,
    color: "bg-gray-500",
  }
}

// Fonction pour obtenir les événements du mois
const getMonthEvents = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const monthPrefix = `${year}-${month}`

  return schoolCalendar.specialEvents.filter((event) => event.date.startsWith(monthPrefix))
}

// Fonction pour obtenir les jours d'école de la semaine
const getSchoolDaysOfWeek = (date) => {
  const startOfWeek = new Date(date)
  const day = startOfWeek.getDay()
  const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1) // Lundi
  startOfWeek.setDate(diff)

  const schoolDays = []
  for (let i = 0; i < 5; i++) {
    // Lundi à vendredi
    const currentDay = new Date(startOfWeek)
    currentDay.setDate(startOfWeek.getDate() + i)

    const isSchool = isSchoolDay(currentDay)
    schoolDays.push({
      date: currentDay,
      dateStr: currentDay.toISOString().split("T")[0],
      dayName: currentDay.toLocaleDateString("fr-FR", { weekday: "long" }),
      isToday: currentDay.toDateString() === date.toDateString(),
      isSchoolDay: isSchool,
    })
  }

  return schoolDays
}

// Données spécifiques par enseignant gabonais
const teacherDataSets = {
  "Prof. Marie MBADINGA": {
    class: "CP1",
    students: [
      { id: 1, name: "Alicia NTOUTOUME", class: "CP1", present: true, absent: false, comment: "" },
      { id: 2, name: "Boris MBOUMBA", class: "CP1", present: false, absent: true, comment: "Maladie" },
      { id: 3, name: "Cynthia NDONG", class: "CP1", present: true, absent: false, comment: "" },
      { id: 4, name: "Daryl MOUSSOUNDA", class: "CP1", present: true, absent: false, comment: "" },
      { id: 5, name: "Esther OYANE", class: "CP1", present: false, absent: true, comment: "Rendez-vous médical" },
      { id: 6, name: "Fabrice NZAMBA", class: "CP1", present: true, absent: false, comment: "" },
      { id: 7, name: "Grace MOUNGUENGUI", class: "CP1", present: true, absent: false, comment: "" },
      { id: 8, name: "Hermann KOUMBA", class: "CP1", present: true, absent: false, comment: "" },
    ],
    evaluations: [
      { id: 1, student: "Alicia NTOUTOUME", subject: "Lecture", level: "Bien", date: "2025-09-15" },
      { id: 2, student: "Boris MBOUMBA", subject: "Écriture", level: "Assez Bien", date: "2025-09-15" },
      { id: 3, student: "Cynthia NDONG", subject: "Calcul", level: "Très Bien", date: "2025-09-14" },
      { id: 4, student: "Daryl MOUSSOUNDA", subject: "Lecture", level: "Bien", date: "2025-09-13" },
    ],
  },
  "Prof. Jean NZIGOU": {
    class: "CP2",
    students: [
      { id: 1, name: "Audrey MINTSA", class: "CP2", present: true, absent: false, comment: "" },
      { id: 2, name: "Brice ONDO", class: "CP2", present: true, absent: false, comment: "" },
      { id: 3, name: "Carole NZIENGUI", class: "CP2", present: false, absent: true, comment: "Absence familiale" },
      { id: 4, name: "Dieudonne MBA", class: "CP2", present: true, absent: false, comment: "" },
      { id: 5, name: "Estelle NGUEMA", class: "CP2", present: true, absent: false, comment: "" },
      { id: 6, name: "Franklin OVONO", class: "CP2", present: false, absent: true, comment: "Transport" },
      { id: 7, name: "Georgette ELLA", class: "CP2", present: true, absent: false, comment: "" },
      { id: 8, name: "Hugues NKOGHE", class: "CP2", present: true, absent: false, comment: "" },
    ],
    evaluations: [
      { id: 1, student: "Audrey MINTSA", subject: "Calcul", level: "Bien", date: "2025-09-15" },
      { id: 2, student: "Brice ONDO", subject: "Lecture", level: "Assez Bien", date: "2025-09-14" },
      { id: 3, student: "Carole NZIENGUI", subject: "Écriture", level: "Bien", date: "2025-09-13" },
      { id: 4, student: "Dieudonne MBA", subject: "Calcul", level: "Passable", date: "2025-09-12" },
    ],
  },
  "Prof. Claire OBAME": {
    class: "CE1",
    students: [
      { id: 1, name: "Armel NKOGHE", class: "CE1", present: true, absent: false, comment: "" },
      { id: 2, name: "Belinda MOUNANGA", class: "CE1", present: true, absent: false, comment: "" },
      { id: 3, name: "Cedric NGOUA", class: "CE1", present: true, absent: false, comment: "" },
      { id: 4, name: "Delphine AKUE", class: "CE1", present: false, absent: true, comment: "Maladie" },
      { id: 5, name: "Evrard MEKUI", class: "CE1", present: true, absent: false, comment: "" },
      { id: 6, name: "Fabiola NDOUTOUME", class: "CE1", present: true, absent: false, comment: "" },
      { id: 7, name: "Gaston NZOGHE", class: "CE1", present: true, absent: false, comment: "" },
      { id: 8, name: "Hermine MOUSSOUNDA", class: "CE1", present: true, absent: false, comment: "" },
    ],
    evaluations: [
      { id: 1, student: "Armel NKOGHE", subject: "Mathématiques", level: "Très Bien", date: "2025-09-15" },
      { id: 2, student: "Belinda MOUNANGA", subject: "Français", level: "Bien", date: "2025-09-14" },
      { id: 3, student: "Cedric NGOUA", subject: "Éveil", level: "Assez Bien", date: "2025-09-13" },
      { id: 4, student: "Evrard MEKUI", subject: "Mathématiques", level: "Bien", date: "2025-09-12" },
    ],
  },
}

const evaluationLevels = [
  { value: "Très Bien", color: "bg-green-500", textColor: "text-green-800", description: "Excellente maîtrise des compétences" },
  { value: "Bien", color: "bg-blue-500", textColor: "text-blue-800", description: "Bonne maîtrise des compétences" },
  { value: "Assez Bien", color: "bg-yellow-500", textColor: "text-yellow-800", description: "Maîtrise satisfaisante des compétences" },
  { value: "Passable", color: "bg-orange-500", textColor: "text-orange-800", description: "Maîtrise fragile des compétences" },
  { value: "Insuffisant", color: "bg-red-500", textColor: "text-red-800", description: "Compétences non maîtrisées" },
]

export default function TeacherDashboard() {
  return (
    <AuthGuard requiredRoles={["teacher", "admin"]}>
      <TeacherDashboardContent />
    </AuthGuard>
  )
}

function TeacherDashboardContent() {
  const [currentTeacher, setCurrentTeacher] = useState(null)
  const [students, setStudents] = useState([])
  const [evaluations, setEvaluations] = useState([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [newEvaluation, setNewEvaluation] = useState({ student: "", subject: "", level: "", date: "" })
  const [currentTerm, setCurrentTerm] = useState(null)
  const [schoolDaysThisWeek, setSchoolDaysThisWeek] = useState([])
  const [attendanceHistory, setAttendanceHistory] = useState({})
  const [monthEvents, setMonthEvents] = useState([])

  useEffect(() => {
    // Charger l'utilisateur courant
    const teacherData = localStorage.getItem("currentTeacher")
    const userData = localStorage.getItem("currentUser")

    if (teacherData) {
      const teacher = JSON.parse(teacherData)
      setCurrentTeacher(teacher)
      const dataSet = teacherDataSets[teacher.name as keyof typeof teacherDataSets]
      if (dataSet) {
        setStudents(dataSet.students)
        setEvaluations(dataSet.evaluations)
      }
    } else if (userData) {
      const user = JSON.parse(userData)
      if (user.role === "teacher") {
        const fallback = { name: user.name, class: user.class }
        setCurrentTeacher(fallback)
        const dataSet = teacherDataSets[user.name as keyof typeof teacherDataSets]
        if (dataSet) {
          setStudents(dataSet.students)
          setEvaluations(dataSet.evaluations)
        }
      }
    }

    // Initialiser les informations de calendrier
    const today = new Date()
    setCurrentTerm(getCurrentTerm(today))
    setSchoolDaysThisWeek(getSchoolDaysOfWeek(today))
    setMonthEvents(getMonthEvents(today))

    // Charger l'historique des présences
    const savedAttendance = localStorage.getItem("attendanceHistory")
    if (savedAttendance) {
      setAttendanceHistory(JSON.parse(savedAttendance))
    }
  }, [])

  const handleAttendance = (studentId: number, isPresent: boolean) => {
    setStudents(
      students.map((student) =>
        student.id === studentId
          ? { ...student, present: isPresent, absent: !isPresent, comment: isPresent ? "" : student.comment }
          : student,
      ),
    )
  }

  const handleComment = (studentId: number, comment: string) => {
    setStudents(students.map((student) => (student.id === studentId ? { ...student, comment } : student)))
  }

  const saveAttendance = () => {
    if (!currentTeacher) return

    const attendanceData = {
      date: selectedDate,
      teacher: currentTeacher.name,
      class: currentTeacher.class,
      students: students.map((student) => ({
        id: student.id,
        name: student.name,
        present: student.present,
        absent: student.absent,
        comment: student.comment,
      })),
    }

    // Sauvegarder dans l'historique
    const newHistory = {
      ...attendanceHistory,
      [selectedDate]: attendanceData,
    }

    setAttendanceHistory(newHistory)
    localStorage.setItem("attendanceHistory", JSON.stringify(newHistory))

    alert("Présences sauvegardées avec succès !")
  }

  const loadAttendanceForDate = (date: string) => {
    const savedAttendance = attendanceHistory[date]
    if (savedAttendance && currentTeacher && savedAttendance.teacher === currentTeacher.name) {
      // Charger les données de présence pour cette date
      const updatedStudents = students.map((student) => {
        const savedStudent = savedAttendance.students.find((s) => s.id === student.id)
        return savedStudent
          ? {
              ...student,
              present: savedStudent.present,
              absent: savedStudent.absent,
              comment: savedStudent.comment,
            }
          : student
      })
      setStudents(updatedStudents)
    } else {
      // Réinitialiser les présences si aucune donnée sauvegardée
      const resetStudents = students.map((student) => ({
        ...student,
        present: false,
        absent: false,
        comment: "",
      }))
      setStudents(resetStudents)
    }
  }

  const addEvaluation = () => {
    if (newEvaluation.student && newEvaluation.subject && newEvaluation.level && newEvaluation.date) {
      setEvaluations([
        ...evaluations,
        {
          id: evaluations.length + 1,
          student: newEvaluation.student,
          subject: newEvaluation.subject,
          level: newEvaluation.level,
          date: newEvaluation.date,
        },
      ])
      setNewEvaluation({ student: "", subject: "", level: "", date: "" })
    }
  }

  const getLevelBadge = (level) => {
    const levelInfo = evaluationLevels.find((l) => l.value === level)
    return levelInfo ? (
      <Badge className={`${levelInfo.color} text-white`}>{level}</Badge>
    ) : (
      <Badge variant="secondary">{level}</Badge>
    )
  }

  const presentCount = students.filter((s) => s.present).length
  const absentCount = students.filter((s) => s.absent).length

  const today = new Date()
  const isCurrentlySchoolDay = isSchoolDay(today)
  const selectedDateObj = new Date(selectedDate)
  const isSelectedDateSchoolDay = isSchoolDay(selectedDateObj)

  // Vérifier si l'appel a déjà été fait pour la date sélectionnée
  const isAttendanceTaken = attendanceHistory[selectedDate] !== undefined

  if (!currentTeacher) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Chargement des données...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Espace Enseignant</h1>
                <p className="text-sm text-gray-600">
                  Classe: {currentTeacher.class} - {currentTeacher.name}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  {currentTerm && (
                    <Badge className={`${currentTerm.color} text-white text-xs`}>{currentTerm.name}</Badge>
                  )}
                  <Badge variant="outline" className="text-xs">
                    Année {schoolCalendar.academicYear}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <Home className="w-4 h-4 mr-2" />
                  Accueil
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" size="sm" onClick={() => localStorage.removeItem("currentTeacher")}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Calendrier scolaire info */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <CalendarDays className="w-8 h-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-900">Calendrier Scolaire {schoolCalendar.academicYear}</h3>
                  <p className="text-sm text-blue-700">
                    {isCurrentlySchoolDay ? (
                      <span className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1 text-green-600" />
                        Jour d'école - Appel requis
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1 text-orange-600" />
                        Pas de cours aujourd'hui
                      </span>
                    )}
                  </p>
                  {currentTerm && currentTerm.description && (
                    <p className="text-xs text-blue-600 mt-1">{currentTerm.description}</p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-blue-800">Jours d'école cette semaine:</p>
                <div className="flex space-x-2 mt-1">
                  {schoolDaysThisWeek.map((day, index) => (
                    <Badge
                      key={index}
                      variant={day.isToday ? "default" : "secondary"}
                      className={`${
                        day.isToday
                          ? "bg-blue-600"
                          : day.isSchoolDay
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {day.dayName.slice(0, 3)}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Événements du mois */}
        {monthEvents.length > 0 && (
          <Card className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Calendar className="w-6 h-6 text-purple-600" />
                <h3 className="font-semibold text-purple-900">Événements de ce mois</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {monthEvents.map((event, index) => (
                  <div key={index} className="p-3 bg-white/60 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between mb-1">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          event.type === "important"
                            ? "bg-red-100 text-red-800"
                            : event.type === "academic"
                              ? "bg-blue-100 text-blue-800"
                              : event.type === "exam"
                                ? "bg-orange-100 text-orange-800"
                                : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {event.type}
                      </Badge>
                      <span className="text-xs text-gray-600">
                        {new Date(event.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                    <h4 className="font-medium text-sm text-gray-900">{event.name}</h4>
                    <p className="text-xs text-gray-600 mt-1">{event.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Présents</p>
                  <p className="text-3xl font-bold">{presentCount}</p>
                </div>
                <UserCheck className="w-12 h-12 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100">Absents</p>
                  <p className="text-3xl font-bold">{absentCount}</p>
                </div>
                <UserX className="w-12 h-12 text-red-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Total Élèves</p>
                  <p className="text-3xl font-bold">{students.length}</p>
                </div>
                <Users className="w-12 h-12 text-blue-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="attendance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="attendance" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Présences
            </TabsTrigger>
            <TabsTrigger value="evaluations" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Évaluations
            </TabsTrigger>
          </TabsList>

          {/* Attendance Tab */}
          <TabsContent value="attendance">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl">Prise de Présence</CardTitle>
                    <CardDescription>
                      Marquez les présences et absences - Obligatoire les jours d'école (Lundi-Vendredi)
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-4">
                    <Label htmlFor="date">Date:</Label>
                    <Input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value)
                        loadAttendanceForDate(e.target.value)
                      }}
                      className="w-auto"
                    />
                    {isAttendanceTaken && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Appel fait
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Alerte si ce n'est pas un jour d'école */}
                {!isSelectedDateSchoolDay && (
                  <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center">
                      <AlertCircle className="w-5 h-5 text-orange-600 mr-2" />
                      <p className="text-orange-800 font-medium">
                        Cette date n'est pas un jour d'école (weekend, vacances ou jour férié)
                      </p>
                    </div>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div
                      key={student.id}
                      className="p-4 border rounded-lg bg-white/50 hover:bg-white/70 transition-all duration-300 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {student.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{student.name}</h3>
                            <p className="text-sm text-gray-600">{student.class}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`present-${student.id}`}
                              checked={student.present}
                              onCheckedChange={(checked) => handleAttendance(student.id, checked as boolean)}
                              disabled={!isSelectedDateSchoolDay}
                            />
                            <Label htmlFor={`present-${student.id}`} className="text-green-600 font-medium">
                              Présent
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={`absent-${student.id}`}
                              checked={student.absent}
                              onCheckedChange={(checked) => handleAttendance(student.id, !(checked as boolean))}
                              disabled={!isSelectedDateSchoolDay}
                            />
                            <Label htmlFor={`absent-${student.id}`} className="text-red-600 font-medium">
                              Absent
                            </Label>
                          </div>
                          {student.present ? (
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              Présent
                            </Badge>
                          ) : student.absent ? (
                            <Badge variant="secondary" className="bg-red-100 text-red-800">
                              Absent
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="bg-gray-100 text-gray-800">
                              Non marqué
                            </Badge>
                          )}
                        </div>
                      </div>
                      {student.absent && (
                        <div className="mt-3">
                          <Label htmlFor={`comment-${student.id}`} className="text-sm font-medium text-gray-700">
                            Raison de l'absence:
                          </Label>
                          <Textarea
                            id={`comment-${student.id}`}
                            placeholder="Entrez la raison de l'absence..."
                            value={student.comment}
                            onChange={(e) => handleComment(student.id, e.target.value)}
                            className="mt-1"
                            rows={2}
                            disabled={!isSelectedDateSchoolDay}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-end">
                  <Button
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                    onClick={saveAttendance}
                    disabled={!isSelectedDateSchoolDay}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder les Présences
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Evaluations Tab */}
          <TabsContent value="evaluations">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Add Evaluation Form */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>Ajouter une Évaluation</CardTitle>
                  <CardDescription>Évaluez un élève selon les 5 paliers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800 mb-2">Paliers d'évaluation :</p>
                    <div className="flex flex-wrap gap-2">
                      {evaluationLevels.map((level) => (
                        <Badge key={level.value} className={`${level.color} ${level.textColor}`}>
                          {level.value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="student-select">Élève</Label>
                    <Select
                      value={newEvaluation.student}
                      onValueChange={(value) => setNewEvaluation({ ...newEvaluation, student: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un élève" />
                      </SelectTrigger>
                      <SelectContent>
                        {students.map((student) => (
                          <SelectItem key={student.id} value={student.name}>
                            {student.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="subject">Matière</Label>
                    <Input
                      id="subject"
                      placeholder="Ex: Mathématiques"
                      value={newEvaluation.subject}
                      onChange={(e) => setNewEvaluation({ ...newEvaluation, subject: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="level">Niveau d'évaluation</Label>
                    <Select
                      value={newEvaluation.level}
                      onValueChange={(value) => setNewEvaluation({ ...newEvaluation, level: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un niveau" />
                      </SelectTrigger>
                      <SelectContent>
                        {evaluationLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${level.color}`}></div>
                              {level.value}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="evaluation-date">Date</Label>
                    <Input
                      id="evaluation-date"
                      type="date"
                      value={newEvaluation.date}
                      onChange={(e) => setNewEvaluation({ ...newEvaluation, date: e.target.value })}
                    />
                  </div>
                  <Button
                    onClick={addEvaluation}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Ajouter l'Évaluation
                  </Button>
                </CardContent>
              </Card>

              {/* Evaluations List */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>Évaluations Récentes</CardTitle>
                  <CardDescription>Dernières évaluations saisies</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {evaluations.map((evaluation) => (
                      <div
                        key={evaluation.id}
                        className="p-3 border rounded-lg bg-white/50 hover:bg-white/70 transition-all duration-300"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-gray-900">{evaluation.student}</p>
                            <p className="text-sm text-gray-600">{evaluation.subject}</p>
                          </div>
                          <div className="text-right flex items-center space-x-3">
                            {getLevelBadge(evaluation.level)}
                            <p className="text-xs text-gray-500">{evaluation.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}