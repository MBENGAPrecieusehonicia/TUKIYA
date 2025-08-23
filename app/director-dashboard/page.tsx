"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  BarChart3,
  Users,
  BookOpen,
  Calendar,
  Home,
  LogOut,
  TrendingUp,
  TrendingDown,
  School,
  UserPlus,
  Edit,
  Save,
} from "lucide-react"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

// Simplified data structure to avoid parsing issues
const classesData = [
  {
    id: 1,
    name: "CP1",
    teacher: "Prof. Marie MBADINGA",
    totalStudents: 28,
    presentToday: 26,
    absentToday: 2,
    averageLevel: "Bien",
  },
  {
    id: 2,
    name: "CP2",
    teacher: "Prof. Jean NZIGOU",
    totalStudents: 25,
    presentToday: 23,
    absentToday: 2,
    averageLevel: "Assez Bien",
  },
  {
    id: 3,
    name: "CE1",
    teacher: "Prof. Claire OBAME",
    totalStudents: 27,
    presentToday: 26,
    absentToday: 1,
    averageLevel: "Bien",
  },
  {
    id: 4,
    name: "CE2",
    teacher: "Prof. Rodrigue NZOGHE",
    totalStudents: 24,
    presentToday: 22,
    absentToday: 2,
    averageLevel: "Assez Bien",
  },
  {
    id: 5,
    name: "CM1",
    teacher: "Prof. Sylvie MOUNGUENGUI",
    totalStudents: 26,
    presentToday: 24,
    absentToday: 2,
    averageLevel: "Bien",
  },
  {
    id: 6,
    name: "CM2",
    teacher: "Prof. Bernadette NKOMA",
    totalStudents: 23,
    presentToday: 21,
    absentToday: 2,
    averageLevel: "Très Bien",
  },
]

const initialTeachersData = [
  {
    id: 1,
    name: "Prof. Marie MBADINGA",
    username: "prof.mbadinga",
    class: "CP1",
    email: "marie.mbadinga@akournam2a.ga",
    phone: "+241 06 12 34 56",
    dateCreated: "2024-01-10",
  },
  {
    id: 2,
    name: "Prof. Jean NZIGOU",
    username: "prof.nzigou",
    class: "CP2",
    email: "jean.nzigou@akournam2a.ga",
    phone: "+241 06 23 45 67",
    dateCreated: "2024-01-10",
  },
  {
    id: 3,
    name: "Prof. Claire OBAME",
    username: "prof.obame",
    class: "CE1",
    email: "claire.obame@akournam2a.ga",
    phone: "+241 06 34 56 78",
    dateCreated: "2024-01-10",
  },
  {
    id: 4,
    name: "Prof. Rodrigue NZOGHE",
    username: "prof.nzoghe",
    class: "CE2",
    email: "rodrigue.nzoghe@akournam2a.ga",
    phone: "+241 06 45 67 89",
    dateCreated: "2024-01-12",
  },
  {
    id: 5,
    name: "Prof. Sylvie MOUNGUENGUI",
    username: "prof.mounguengui",
    class: "CM1",
    email: "sylvie.mounguengui@akournam2a.ga",
    phone: "+241 06 56 78 90",
    dateCreated: "2024-01-12",
  },
  {
    id: 6,
    name: "Prof. Bernadette NKOMA",
    username: "prof.nkoma",
    class: "CM2",
    email: "bernadette.nkoma@akournam2a.ga",
    phone: "+241 06 67 89 01",
    dateCreated: "2024-01-12",
  },
]

const studentsData = [
  {
    id: 1,
    name: "Alicia NTOUTOUME",
    class: "CP1",
    dateOfBirth: "2018-03-15",
    parentName: "M. Paul NTOUTOUME",
    parentPhone: "+241 06 11 22 33",
    parentEmail: "paul.ntoutoume@email.ga",
    address: "Quartier Lalala, Libreville",
  },
  {
    id: 2,
    name: "Boris MBOUMBA",
    class: "CP1",
    dateOfBirth: "2018-07-22",
    parentName: "Mme Sylvie MBOUMBA",
    parentPhone: "+241 06 22 33 44",
    parentEmail: "sylvie.mboumba@email.ga",
    address: "Quartier Nzeng-Ayong, Libreville",
  },
  {
    id: 3,
    name: "Audrey MINTSA",
    class: "CP2",
    dateOfBirth: "2017-11-08",
    parentName: "M. Jacques MINTSA",
    parentPhone: "+241 06 33 44 55",
    parentEmail: "jacques.mintsa@email.ga",
    address: "Quartier Akournam, Libreville",
  },
  {
    id: 4,
    name: "Armel NKOGHE",
    class: "CE1",
    dateOfBirth: "2016-05-12",
    parentName: "Mme Grace NKOGHE",
    parentPhone: "+241 06 44 55 66",
    parentEmail: "grace.nkoghe@email.ga",
    address: "Quartier Okala, Libreville",
  },
]

const detailedAttendance = [
  { student: "Alicia NTOUTOUME", class: "CP1", status: "Présent", comment: "" },
  { student: "Boris MBOUMBA", class: "CP1", status: "Absent", comment: "Maladie" },
  { student: "Audrey MINTSA", class: "CP2", status: "Présent", comment: "" },
  { student: "Armel NKOGHE", class: "CE1", status: "Présent", comment: "" },
]

const recentEvaluations = [
  { student: "Alicia NTOUTOUME", class: "CP1", subject: "Lecture", level: "Bien", date: "2024-01-15" },
  { student: "Boris MBOUMBA", class: "CP1", subject: "Écriture", level: "Assez Bien", date: "2024-01-15" },
  { student: "Audrey MINTSA", class: "CP2", subject: "Calcul", level: "Bien", date: "2024-01-14" },
  { student: "Armel NKOGHE", class: "CE1", subject: "Mathématiques", level: "Très Bien", date: "2024-01-14" },
]

const evaluationLevels = [
  {
    value: "Très Bien",
    color: "bg-green-500",
    textColor: "text-green-800",
    description: "Objectifs largement dépassés",
  },
  { value: "Bien", color: "bg-blue-500", textColor: "text-blue-800", description: "Objectifs atteints" },
  {
    value: "Assez Bien",
    color: "bg-yellow-500",
    textColor: "text-yellow-800",
    description: "Objectifs partiellement atteints",
  },
  {
    value: "Passable",
    color: "bg-orange-500",
    textColor: "text-orange-800",
    description: "Objectifs en cours d'acquisition",
  },
  { value: "Insuffisant", color: "bg-red-500", textColor: "text-red-800", description: "Objectifs non atteints" },
]

const availableClasses = ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"]

const bulletinColors = [
  { class: "CP1", primary: "bg-red-500", secondary: "bg-red-100", text: "text-red-800" },
  { class: "CP2", primary: "bg-blue-500", secondary: "bg-blue-100", text: "text-blue-800" },
  { class: "CE1", primary: "bg-green-500", secondary: "bg-green-100", text: "text-green-800" },
  { class: "CE2", primary: "bg-purple-500", secondary: "bg-purple-100", text: "text-purple-800" },
  { class: "CM1", primary: "bg-orange-500", secondary: "bg-orange-100", text: "text-orange-800" },
  { class: "CM2", primary: "bg-pink-500", secondary: "bg-pink-100", text: "text-pink-800" },
]

const bulletinData = [
  {
    student: "Alicia NTOUTOUME",
    class: "CP1",
    trimester: "1er Trimestre",
    subjects: [
      { name: "Lecture", grade: "Bien", coefficient: 3 },
      { name: "Écriture", grade: "Assez Bien", coefficient: 3 },
      { name: "Calcul", grade: "Bien", coefficient: 3 },
      { name: "Dessin", grade: "Très Bien", coefficient: 2 },
    ],
    dateOfBirth: "15/03/2018",
    parentName: "M. Paul NTOUTOUME",
    parentPhone: "+241 06 11 22 33",
    address: "Quartier Lalala, Libreville",
  },
  {
    student: "Boris MBOUMBA",
    class: "CP1",
    trimester: "1er Trimestre",
    subjects: [
      { name: "Lecture", grade: "Assez Bien", coefficient: 3 },
      { name: "Écriture", grade: "Bien", coefficient: 3 },
      { name: "Calcul", grade: "Assez Bien", coefficient: 3 },
      { name: "Dessin", grade: "Bien", coefficient: 2 },
    ],
    dateOfBirth: "22/07/2018",
    parentName: "Mme Sylvie MBOUMBA",
    parentPhone: "+241 06 22 33 44",
    address: "Quartier Nzeng-Ayong, Libreville",
  },
  {
    student: "Audrey MINTSA",
    class: "CP2",
    trimester: "1er Trimestre",
    subjects: [
      { name: "Lecture", grade: "Très Bien", coefficient: 3 },
      { name: "Écriture", grade: "Bien", coefficient: 3 },
      { name: "Calcul", grade: "Très Bien", coefficient: 3 },
      { name: "Dessin", grade: "Bien", coefficient: 2 },
    ],
    dateOfBirth: "08/11/2017",
    parentName: "M. Jacques MINTSA",
    parentPhone: "+241 06 33 44 55",
    address: "Quartier Akournam, Libreville",
  },
  {
    student: "Armel NKOGHE",
    class: "CE1",
    trimester: "1er Trimestre",
    subjects: [
      { name: "Français", grade: "Bien", coefficient: 4 },
      { name: "Mathématiques", grade: "Très Bien", coefficient: 4 },
      { name: "Sciences", grade: "Bien", coefficient: 3 },
      { name: "Histoire-Géo", grade: "Assez Bien", coefficient: 2 },
    ],
    dateOfBirth: "12/05/2016",
    parentName: "Mme Grace NKOGHE",
    parentPhone: "+241 06 44 55 66",
    address: "Quartier Okala, Libreville",
  },
]

function DirectorDashboardContent() {
  const [selectedClass, setSelectedClass] = useState("all")
  const [teachers, setTeachers] = useState(initialTeachersData)
  const [students, setStudents] = useState(studentsData)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newTeacher, setNewTeacher] = useState({ name: "", username: "", class: "", email: "", phone: "" })
  const [selectedBulletinClass, setSelectedBulletinClass] = useState("CP1")
  const [selectedTrimester, setSelectedTrimester] = useState("1er Trimestre")

  const totalStudents = classesData.reduce((sum, cls) => sum + cls.totalStudents, 0)
  const totalPresent = classesData.reduce((sum, cls) => sum + cls.presentToday, 0)
  const totalAbsent = classesData.reduce((sum, cls) => sum + cls.absentToday, 0)

  const filteredAttendance =
    selectedClass === "all" ? detailedAttendance : detailedAttendance.filter((record) => record.class === selectedClass)
  const filteredEvaluations =
    selectedClass === "all"
      ? recentEvaluations
      : recentEvaluations.filter((evaluation) => evaluation.class === selectedClass)

  const getLevelBadge = (level: string) => {
    const levelInfo = evaluationLevels.find((l) => l.value === level)
    return levelInfo ? (
      <Badge className={`${levelInfo.color} text-white`}>{level}</Badge>
    ) : (
      <Badge variant="secondary">{level}</Badge>
    )
  }

  const handleAddTeacher = () => {
    if (newTeacher.name && newTeacher.username && newTeacher.class && newTeacher.email) {
      const teacher = {
        id: teachers.length + 1,
        ...newTeacher,
        dateCreated: new Date().toISOString().split("T")[0],
      }
      setTeachers([...teachers, teacher])
      setNewTeacher({ name: "", username: "", class: "", email: "", phone: "" })
      setIsAddDialogOpen(false)
    }
  }

  // Ajout de la fonction pour obtenir les couleurs d'une classe
  const getClassColors = (className: string) => {
    return bulletinColors.find((c) => c.class === className) || bulletinColors[0]
  }

  // Ajout de la fonction pour filtrer les bulletins par classe
  const getFilteredBulletins = () => {
    return bulletinData.filter(
      (bulletin) => bulletin.class === selectedBulletinClass && bulletin.trimester === selectedTrimester,
    )
  }

  // Ajout de la fonction pour calculer l'âge
  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birth = new Date(dateOfBirth.split("/").reverse().join("-"))
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-yellow-50 to-blue-50">
      {/* Header */}
      <header className="glassmorphism-strong shadow-lg border-b border-white/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="p-2 gabon-gradient rounded-lg shadow-lg animate-neomorphism-glow">
                <School className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gabon-text">Espace Directrice</h1>
                <p className="text-sm text-gray-600">École Publique Akournam 2 A - Mme CHANGAUT M Prudence</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" size="sm" className="hybrid-button bg-transparent">
                  <Home className="w-4 h-4 mr-2" />
                  Accueil
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" size="sm" className="hybrid-button bg-transparent">
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="hybrid-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Total Élèves</p>
                  <p className="text-3xl font-bold">{totalStudents}</p>
                </div>
                <Users className="w-12 h-12 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="hybrid-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Présents Aujourd'hui</p>
                  <p className="text-3xl font-bold">{totalPresent}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-green-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="hybrid-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100">Absents Aujourd'hui</p>
                  <p className="text-3xl font-bold">{totalAbsent}</p>
                </div>
                <TrendingDown className="w-12 h-12 text-red-200" />
              </div>
            </CardContent>
          </Card>
          <Card className="hybrid-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Enseignants</p>
                  <p className="text-3xl font-bold">{teachers.length}</p>
                </div>
                <BarChart3 className="w-12 h-12 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="attendance" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <TabsList className="glassmorphism-card">
              <TabsTrigger value="attendance" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Présences
              </TabsTrigger>
              <TabsTrigger value="evaluations" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Évaluations
              </TabsTrigger>
              <TabsTrigger value="bulletins" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Bulletins
              </TabsTrigger>
              <TabsTrigger value="teachers" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Enseignants
              </TabsTrigger>
              <TabsTrigger value="students" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Élèves
              </TabsTrigger>
            </TabsList>

            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-48 glassmorphism-card">
                <SelectValue placeholder="Filtrer par classe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les classes</SelectItem>
                {classesData.map((classItem) => (
                  <SelectItem key={classItem.id} value={classItem.name}>
                    {classItem.name} - {classItem.teacher}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Attendance Tab */}
          <TabsContent value="attendance">
            <Card className="hybrid-card shadow-xl">
              <CardHeader>
                <CardTitle>Présences du jour</CardTitle>
                <CardDescription>
                  {selectedClass === "all" ? "Toutes les classes" : `Classe: ${selectedClass}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredAttendance.map((record, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg glassmorphism hover:glassmorphism-strong transition-all duration-300"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {record.student
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{record.student}</h3>
                            <p className="text-sm text-gray-600">{record.class}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          {record.status === "Présent" ? (
                            <Badge className="bg-green-100 text-green-800">Présent</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-800">Absent</Badge>
                          )}
                          {record.comment && <p className="text-sm text-gray-600 italic">"{record.comment}"</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Evaluations Tab */}
          <TabsContent value="evaluations">
            <Card className="hybrid-card shadow-xl">
              <CardHeader>
                <CardTitle>Évaluations Récentes</CardTitle>
                <CardDescription>
                  Système d'évaluation par paliers -{" "}
                  {selectedClass === "all" ? "Toutes les classes" : `Classe: ${selectedClass}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Paliers d'évaluation :</h4>
                  <div className="flex flex-wrap gap-2">
                    {evaluationLevels.map((level) => (
                      <Badge key={level.value} className={`${level.color} text-white`}>
                        {level.value}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {filteredEvaluations.map((evaluation, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg bg-white/50 hover:bg-white/70 transition-all duration-300"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {evaluation.student
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{evaluation.student}</h3>
                            <p className="text-sm text-gray-600">
                              {evaluation.class} - {evaluation.subject}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex items-center space-x-4">
                          {getLevelBadge(evaluation.level)}
                          <p className="text-xs text-gray-500">{evaluation.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bulletins">
            <Card className="hybrid-card shadow-xl">
              <CardHeader>
                <CardTitle className="gabon-text">Bulletins Scolaires</CardTitle>
                <CardDescription>Génération et consultation des bulletins par classe</CardDescription>
                <div className="flex gap-4 mt-4">
                  <Select value={selectedBulletinClass} onValueChange={setSelectedBulletinClass}>
                    <SelectTrigger className="w-48 glassmorphism-card">
                      <SelectValue placeholder="Sélectionner une classe" />
                    </SelectTrigger>
                    <SelectContent>
                      {classesData.map((classItem) => (
                        <SelectItem key={classItem.id} value={classItem.name}>
                          {classItem.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedTrimester} onValueChange={setSelectedTrimester}>
                    <SelectTrigger className="w-48 glassmorphism-card">
                      <SelectValue placeholder="Sélectionner un trimestre" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1er Trimestre">1er Trimestre</SelectItem>
                      <SelectItem value="2ème Trimestre">2ème Trimestre</SelectItem>
                      <SelectItem value="3ème Trimestre">3ème Trimestre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {getFilteredBulletins().map((bulletin, index) => {
                    const classColors = getClassColors(bulletin.class)
                    const averageScore = (
                      bulletin.subjects.reduce((sum, subject) => {
                        const score =
                          subject.grade === "Très Bien"
                            ? 4
                            : subject.grade === "Bien"
                              ? 3
                              : subject.grade === "Assez Bien"
                                ? 2
                                : subject.grade === "Passable"
                                  ? 1
                                  : 0
                        return sum + score
                      }, 0) / bulletin.subjects.length
                    ).toFixed(1)

                    const averageGrade =
                      parseFloat(averageScore) >= 3.5
                        ? "Très Bien"
                        : parseFloat(averageScore) >= 2.5
                          ? "Bien"
                          : parseFloat(averageScore) >= 1.5
                            ? "Assez Bien"
                            : parseFloat(averageScore) >= 0.5
                              ? "Passable"
                              : "Insuffisant"

                    return (
                      <div
                        key={index}
                        className={`p-6 border-2 rounded-lg hybrid-card hover:shadow-lg transition-all duration-300`}
                        style={{ borderColor: classColors.primary.replace("bg-", "") }}
                      >
                        <div className={`${classColors.primary} text-white p-4 rounded-t-lg -mx-6 -mt-6 mb-6`}>
                          <div className="text-center">
                            <h2 className="text-xl font-bold">RÉPUBLIQUE GABONAISE</h2>
                            <p className="text-sm opacity-90 font-semibold">UNION - TRAVAIL - JUSTICE</p>
                            <hr className="my-2 opacity-50" />
                            <h3 className="text-lg font-semibold">École Publique Akournam 2 A</h3>
                            <p className="text-sm">BULLETIN SCOLAIRE - {bulletin.trimester}</p>
                          </div>
                        </div>

                        {/* Informations de l'élève */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          <div className={`p-4 glassmorphism-card rounded-lg`}>
                            <h4 className={`font-semibold ${classColors.text} mb-3`}>Informations Élève</h4>
                            <div className="space-y-2 text-sm">
                              <p>
                                <strong>Nom :</strong> {bulletin.student}
                              </p>
                              <p>
                                <strong>Classe :</strong> {bulletin.class}
                              </p>
                              <p>
                                <strong>Date de naissance :</strong> {bulletin.dateOfBirth}
                              </p>
                              <p>
                                <strong>Âge :</strong> {calculateAge(bulletin.dateOfBirth)} ans
                              </p>
                            </div>
                          </div>
                          <div className={`p-4 glassmorphism-card rounded-lg`}>
                            <h4 className={`font-semibold ${classColors.text} mb-3`}>Contact Parents</h4>
                            <div className="space-y-2 text-sm">
                              <p>
                                <strong>Parent/Tuteur :</strong> {bulletin.parentName}
                              </p>
                              <p>
                                <strong>Téléphone :</strong> {bulletin.parentPhone}
                              </p>
                              <p>
                                <strong>Adresse :</strong> {bulletin.address}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className={`font-semibold ${classColors.text} mb-4`}>Évaluations par Matière</h4>
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse glassmorphism-card rounded-lg overflow-hidden">
                              <thead>
                                <tr className={`${classColors.primary} text-white`}>
                                  <th className="border border-gray-300 p-3 text-left">Matière</th>
                                  <th className="border border-gray-300 p-3 text-center">Moyenne</th>
                                  <th className="border border-gray-300 p-3 text-center">Niveau</th>
                                  <th className="border border-gray-300 p-3 text-center">Appréciation</th>
                                </tr>
                              </thead>
                              <tbody>
                                {bulletin.subjects.map((subject, subIndex) => {
                                  const subjectAverage =
                                    subject.grade === "Très Bien"
                                      ? "16.5/20"
                                      : subject.grade === "Bien"
                                        ? "14.2/20"
                                        : subject.grade === "Assez Bien"
                                          ? "11.8/20"
                                          : subject.grade === "Passable"
                                            ? "9.5/20"
                                            : "6.2/20"

                                  return (
                                    <tr key={subIndex} className="hover:glassmorphism-strong">
                                      <td className="border border-gray-300 p-3 font-medium">{subject.name}</td>
                                      <td className="border border-gray-300 p-3 text-center font-semibold">
                                        {subjectAverage}
                                      </td>
                                      <td className="border border-gray-300 p-3 text-center">
                                        {getLevelBadge(subject.grade)}
                                      </td>
                                      <td className="border border-gray-300 p-3 text-center text-sm">
                                        {subject.grade === "Très Bien" && "Excellent travail"}
                                        {subject.grade === "Bien" && "Bon niveau"}
                                        {subject.grade === "Assez Bien" && "Peut mieux faire"}
                                        {subject.grade === "Passable" && "Efforts à fournir"}
                                        {subject.grade === "Insuffisant" && "Travail insuffisant"}
                                      </td>
                                    </tr>
                                  )
                                })}
                              </tbody>
                              <tfoot>
                                <tr className={`glassmorphism-strong font-semibold`}>
                                  <td className="border border-gray-300 p-3">MOYENNE GÉNÉRALE</td>
                                  <td className="border border-gray-300 p-3 text-center">{averageScore}/4</td>
                                  <td className="border border-gray-300 p-3 text-center">
                                    {getLevelBadge(averageGrade)}
                                  </td>
                                  <td className="border border-gray-300 p-3 text-center text-sm">
                                    {averageGrade === "Très Bien" && "Félicitations"}
                                    {averageGrade === "Bien" && "Bon travail"}
                                    {averageGrade === "Assez Bien" && "Encouragements"}
                                    {averageGrade === "Passable" && "Doit faire des efforts"}
                                    {averageGrade === "Insuffisant" && "Redoublement envisagé"}
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className={`font-semibold ${classColors.text} mb-4`}>Signatures</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center glassmorphism-card p-4 rounded-lg">
                              <p className="font-medium mb-2">La Directrice</p>
                              <div className="border-t-2 border-gray-400 pt-2 mt-8">
                                <p className="text-sm text-gray-600">Mme CHANGAUT M Prudence</p>
                              </div>
                            </div>
                            <div className="text-center glassmorphism-card p-4 rounded-lg">
                              <p className="font-medium mb-2">L'Enseignant(e)</p>
                              <div className="border-t-2 border-gray-400 pt-2 mt-8">
                                <p className="text-sm text-gray-600">
                                  {classesData.find((c) => c.name === bulletin.class)?.teacher || "Enseignant"}
                                </p>
                              </div>
                            </div>
                            <div className="text-center glassmorphism-card p-4 rounded-lg">
                              <p className="font-medium mb-2">Le Parent/Tuteur</p>
                              <div className="border-t-2 border-gray-400 pt-2 mt-8">
                                <p className="text-sm text-gray-600">{bulletin.parentName}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t">
                          <div className="text-sm text-gray-600">
                            <p>Bulletin généré le {new Date().toLocaleDateString("fr-FR")}</p>
                            <p>Directrice : Mme CHANGAUT M Prudence</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="hybrid-button bg-transparent"
                              onClick={() => window.print()}
                            >
                              🖨️ Imprimer
                            </Button>
                            <Button
                              size="sm"
                              className="gabon-gradient hover:opacity-90 text-white"
                              onClick={() => {
                                // Simulation d'export PDF
                                alert(`Export PDF du bulletin de ${bulletin.student} en cours...`)
                              }}
                            >
                              📄 Exporter PDF
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {getFilteredBulletins().length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Aucun bulletin disponible pour la classe {selectedBulletinClass}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Teachers Management Tab */}
          <TabsContent value="teachers">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Gestion des Enseignants</CardTitle>
                    <CardDescription>Créer, modifier et supprimer les profils enseignants</CardDescription>
                  </div>
                  <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Nouvel Enseignant
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Ajouter un Enseignant</DialogTitle>
                        <DialogDescription>Créez un nouveau profil enseignant pour l'école.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="name" className="text-right">
                            Nom complet
                          </Label>
                          <Input
                            id="name"
                            value={newTeacher.name}
                            onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                            className="col-span-3"
                            placeholder="Prof. Nom PRENOM"
                          />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="username" className="text-right">
                            Nom d'utilisateur
                          </Label>
                          <Input
                            id="username"
                            value={newTeacher.username}
                            onChange={(e) => setNewTeacher({ ...newTeacher, username: e.target.value })}
                            className="col-span-3"
                            placeholder="prof.nom"
                          />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="class" className="text-right">
                            Classe
                          </Label>
                          <Select
                            value={newTeacher.class}
                            onValueChange={(value) => setNewTeacher({ ...newTeacher, class: value })}
                          >
                            <SelectTrigger className="col-span-3">
                              <SelectValue placeholder="Sélectionnez une classe" />
                            </SelectTrigger>
                            <SelectContent>
                              {availableClasses.map((cls) => (
                                <SelectItem key={cls} value={cls}>
                                  {cls}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="email" className="text-right">
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={newTeacher.email}
                            onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
                            className="col-span-3"
                            placeholder="nom@akournam2a.ga"
                          />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="phone" className="text-right">
                            Téléphone
                          </Label>
                          <Input
                            id="phone"
                            value={newTeacher.phone}
                            onChange={(e) => setNewTeacher({ ...newTeacher, phone: e.target.value })}
                            className="col-span-3"
                            placeholder="+241 06 12 34 56"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                          Annuler
                        </Button>
                        <Button onClick={handleAddTeacher}>
                          <Save className="w-4 h-4 mr-2" />
                          Créer
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teachers.map((teacher) => (
                    <div
                      key={teacher.id}
                      className="p-4 border rounded-lg bg-white/50 hover:bg-white/70 transition-all duration-300"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {teacher.name
                              .split(" ")
                              .slice(-2)
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{teacher.name}</h3>
                            <p className="text-sm text-gray-600">Classe: {teacher.class}</p>
                            <p className="text-xs text-gray-500">
                              {teacher.email} • {teacher.phone}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            {teacher.username}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Management Tab */}
          <TabsContent value="students">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle>Gestion des Élèves</CardTitle>
                <CardDescription>Ajouter, modifier et supprimer les profils des élèves</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div
                      key={student.id}
                      className="p-4 border rounded-lg bg-white/50 hover:bg-white/70 transition-all duration-300"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {student.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{student.name}</h3>
                            <p className="text-sm text-gray-600">
                              Classe: {student.class} • Né(e) le {student.dateOfBirth}
                            </p>
                            <p className="text-xs text-gray-500">
                              Parent: {student.parentName} • {student.parentPhone}
                            </p>
                            <p className="text-xs text-gray-500">
                              {student.parentEmail} • {student.address}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            {student.class}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function DirectorDashboard() {
  return (
    <AuthGuard requiredRoles={["director", "admin"]}>
      <DirectorDashboardContent />
    </AuthGuard>
  )
}
