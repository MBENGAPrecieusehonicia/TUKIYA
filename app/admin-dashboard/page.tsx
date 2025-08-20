"use client"

import { AuthGuard } from "@/components/auth-guard"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Shield,
  Users,
  GraduationCap,
  UserPlus,
  Edit,
  Trash2,
  Save,
  Home,
  LogOut,
  Eye,
  EyeOff,
  BarChart3,
  Settings,
  Database,
  Activity,
  UserCheck,
  UserX,
  Key,
  Download,
} from "lucide-react"
import Link from "next/link"

// Données initiales des utilisateurs
const initialUsersData = [
  // Administrateurs
  {
    id: 1,
    username: "admin.system",
    name: "Administrateur Système",
    email: "admin@akournam2a.ga",
    phone: "+241 01 23 45 67",
    role: "admin",
    password: "admin2025",
    dateCreated: "2025-01-01",
    lastLogin: "2025-01-24",
    status: "active",
    permissions: ["all"],
  },

  // Directeurs
  {
    id: 2,
    username: "mme.changaut",
    name: "Mme CHANGAUT M Prudence",
    email: "directrice@akournam2a.ga",
    phone: "+241 06 11 22 33",
    role: "director",
    password: "admin123",
    school: "École Publique Akournam 2 A",
    dateCreated: "2025-01-01",
    lastLogin: "2025-01-23",
    status: "active",
  },

  // Enseignants
  {
    id: 3,
    username: "prof.mbadinga",
    name: "Prof. Marie MBADINGA",
    email: "marie.mbadinga@akournam2a.ga",
    phone: "+241 06 12 34 56",
    role: "teacher",
    password: "123456",
    class: "CP1",
    dateCreated: "2025-01-10",
    lastLogin: "2025-01-24",
    status: "active",
  },
  {
    id: 4,
    username: "prof.nzigou",
    name: "Prof. Jean NZIGOU",
    email: "jean.nzigou@akournam2a.ga",
    phone: "+241 06 23 45 67",
    role: "teacher",
    password: "123456",
    class: "CP2",
    dateCreated: "2025-01-10",
    lastLogin: "2025-01-23",
    status: "active",
  },
  {
    id: 5,
    username: "prof.obame",
    name: "Prof. Claire OBAME",
    email: "claire.obame@akournam2a.ga",
    phone: "+241 06 34 56 78",
    role: "teacher",
    password: "123456",
    class: "CE1",
    dateCreated: "2025-01-10",
    lastLogin: "2025-01-22",
    status: "active",
  },

  // Élèves (exemples)
  {
    id: 6,
    username: "eleve.alicia",
    name: "Alicia NTOUTOUME",
    email: "parent.alicia@email.com",
    phone: "+241 07 11 22 33",
    role: "student",
    password: "eleve123",
    class: "CP1",
    parentName: "M. Paul NTOUTOUME",
    dateOfBirth: "2018-03-15",
    dateCreated: "2025-01-15",
    lastLogin: "2025-01-20",
    status: "active",
  },
  {
    id: 7,
    username: "eleve.boris",
    name: "Boris MBOUMBA",
    email: "parent.boris@email.com",
    phone: "+241 07 22 33 44",
    role: "student",
    password: "eleve123",
    class: "CP1",
    parentName: "Mme Sylvie MBOUMBA",
    dateOfBirth: "2018-07-22",
    dateCreated: "2025-01-15",
    lastLogin: "2025-01-19",
    status: "active",
  },
]

const availableClasses = ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"]
const availableRoles = [
  { value: "admin", label: "Administrateur", icon: Shield, color: "bg-red-500" },
  { value: "director", label: "Directeur", icon: BarChart3, color: "bg-purple-500" },
  { value: "teacher", label: "Enseignant", icon: Users, color: "bg-blue-500" },
  { value: "student", label: "Élève", icon: GraduationCap, color: "bg-green-500" },
]

export default function AdminDashboard() {
  return (
    <AuthGuard requiredRoles={["admin"]}>
      <AdminDashboardContent />
    </AuthGuard>
  )
}

function AdminDashboardContent() {
  const [currentAdmin, setCurrentAdmin] = useState(null)
  const [users, setUsers] = useState(initialUsersData)
  const [selectedRole, setSelectedRole] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isBulkDialogOpen, setIsBulkDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState([])
  const [bulkAction, setBulkAction] = useState("")
  const [newUser, setNewUser] = useState({
    username: "",
    name: "",
    email: "",
    phone: "",
    role: "",
    password: "",
    class: "",
    school: "",
    parentName: "",
    dateOfBirth: "",
    address: "",
    permissions: [],
  })

  useEffect(() => {
    const userData = localStorage.getItem("currentUser")
    if (userData) {
      const user = JSON.parse(userData)
      if (user.role === "admin") {
        setCurrentAdmin(user)
      } else {
        // Rediriger si pas admin
        window.location.href = "/"
      }
    } else {
      window.location.href = "/"
    }
  }, [])

  const getRoleInfo = (role) => {
    return availableRoles.find((r) => r.value === role) || availableRoles[0]
  }

  const getFilteredUsers = () => {
    let filtered = users

    if (selectedRole !== "all") {
      filtered = filtered.filter((user) => user.role === selectedRole)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }

  const generateUsername = (name, role) => {
    const cleanName = name
      .toLowerCase()
      .replace(/prof\.|mme\.|m\./g, "")
      .trim()
      .split(" ")

    const prefix = role === "teacher" ? "prof." : role === "director" ? "dir." : role === "student" ? "eleve." : ""

    return prefix + cleanName[cleanName.length - 1]
  }

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    let password = ""
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleAddStudent = () => {
    if (newUser.name && newUser.role === "student") {
      const student = {
        id: users.length + 1,
        username: newUser.username || generateUsername(newUser.name, "student"),
        password: newUser.password || generatePassword(),
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: "student",
        class: newUser.class,
        parentName: newUser.parentName,
        dateOfBirth: newUser.dateOfBirth,
        address: newUser.address,
        dateCreated: new Date().toISOString().split("T")[0],
        lastLogin: "Jamais",
        status: "active",
        age: newUser.dateOfBirth ? new Date().getFullYear() - new Date(newUser.dateOfBirth).getFullYear() : null,
      }

      setUsers([...users, student])
      // Also add to students data
      const studentsData = JSON.parse(localStorage.getItem("demoStudents") || "[]")
      const newStudent = {
        id: studentsData.length + 1,
        name: newUser.name,
        class: newUser.class,
        age: student.age,
        dateOfBirth: newUser.dateOfBirth,
        parentName: newUser.parentName,
        parentPhone: newUser.phone,
        address: newUser.address,
        medicalInfo: "Aucune allergie connue",
        enrollmentDate: new Date().toISOString().split("T")[0],
      }
      studentsData.push(newStudent)
      localStorage.setItem("demoStudents", JSON.stringify(studentsData))

      resetNewUserForm()
      setIsAddDialogOpen(false)
    }
  }

  const handleAddTeacher = () => {
    if (newUser.name && newUser.role === "teacher") {
      const teacher = {
        id: users.length + 1,
        username: newUser.username || generateUsername(newUser.name, "teacher"),
        password: newUser.password || generatePassword(),
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: "teacher",
        class: newUser.class,
        dateCreated: new Date().toISOString().split("T")[0],
        lastLogin: "Jamais",
        status: "active",
      }

      setUsers([...users, teacher])
      // Also add to teachers data
      const teachersData = JSON.parse(localStorage.getItem("demoTeachers") || "[]")
      const newTeacher = {
        id: teachersData.length + 1,
        name: newUser.name,
        class: newUser.class,
        email: newUser.email,
        phone: newUser.phone,
        subject: "Enseignement général",
        hireDate: new Date().toISOString().split("T")[0],
      }
      teachersData.push(newTeacher)
      localStorage.setItem("demoTeachers", JSON.stringify(teachersData))

      resetNewUserForm()
      setIsAddDialogOpen(false)
    }
  }

  const resetNewUserForm = () => {
    setNewUser({
      username: "",
      name: "",
      email: "",
      phone: "",
      role: "",
      password: "",
      class: "",
      school: "",
      parentName: "",
      dateOfBirth: "",
      address: "",
      permissions: [],
    })
  }

  const handleAddUser = () => {
    if (newUser.name && newUser.email && newUser.role) {
      if (newUser.role === "student") {
        handleAddStudent()
      } else if (newUser.role === "teacher") {
        handleAddTeacher()
      } else {
        // Handle other roles (admin, director)
        const user = {
          id: users.length + 1,
          username: newUser.username || generateUsername(newUser.name, newUser.role),
          password: newUser.password || generatePassword(),
          dateCreated: new Date().toISOString().split("T")[0],
          lastLogin: "Jamais",
          status: "active",
          ...newUser,
        }

        setUsers([...users, user])
        resetNewUserForm()
        setIsAddDialogOpen(false)
      }
    }
  }

  const handleDeleteUser = (userId) => {
    const userToDelete = users.find((u) => u.id === userId)

    // Remove from users list
    setUsers(users.filter((u) => u.id !== userId))

    // Also remove from specific data stores
    if (userToDelete?.role === "student") {
      const studentsData = JSON.parse(localStorage.getItem("demoStudents") || "[]")
      const updatedStudents = studentsData.filter((s) => s.name !== userToDelete.name)
      localStorage.setItem("demoStudents", JSON.stringify(updatedStudents))
    } else if (userToDelete?.role === "teacher") {
      const teachersData = JSON.parse(localStorage.getItem("demoTeachers") || "[]")
      const updatedTeachers = teachersData.filter((t) => t.name !== userToDelete.name)
      localStorage.setItem("demoTeachers", JSON.stringify(updatedTeachers))
    }
  }

  const handleUpdateUser = () => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? editingUser : u)))

      // Update in specific data stores
      if (editingUser.role === "student") {
        const studentsData = JSON.parse(localStorage.getItem("demoStudents") || "[]")
        const updatedStudents = studentsData.map((s) =>
          s.name === editingUser.name
            ? {
                ...s,
                name: editingUser.name,
                class: editingUser.class,
                parentName: editingUser.parentName,
                parentPhone: editingUser.phone,
                address: editingUser.address,
                age: editingUser.dateOfBirth
                  ? new Date().getFullYear() - new Date(editingUser.dateOfBirth).getFullYear()
                  : s.age,
              }
            : s,
        )
        localStorage.setItem("demoStudents", JSON.stringify(updatedStudents))
      } else if (editingUser.role === "teacher") {
        const teachersData = JSON.parse(localStorage.getItem("demoTeachers") || "[]")
        const updatedTeachers = teachersData.map((t) =>
          t.name === editingUser.name
            ? {
                ...t,
                name: editingUser.name,
                class: editingUser.class,
                email: editingUser.email,
                phone: editingUser.phone,
              }
            : t,
        )
        localStorage.setItem("demoTeachers", JSON.stringify(updatedTeachers))
      }

      setIsEditDialogOpen(false)
      setEditingUser(null)
    }
  }

  const handleBulkAction = () => {
    if (selectedUsers.length === 0) return

    switch (bulkAction) {
      case "activate":
        setUsers(users.map((u) => (selectedUsers.includes(u.id) ? { ...u, status: "active" } : u)))
        break
      case "deactivate":
        setUsers(users.map((u) => (selectedUsers.includes(u.id) ? { ...u, status: "inactive" } : u)))
        break
      case "delete":
        setUsers(users.filter((u) => !selectedUsers.includes(u.id)))
        break
      case "reset-password":
        setUsers(users.map((u) => (selectedUsers.includes(u.id) ? { ...u, password: generatePassword() } : u)))
        break
    }

    setSelectedUsers([])
    setBulkAction("")
    setIsBulkDialogOpen(false)
  }

  const handleSelectUser = (userId) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  const handleSelectAll = () => {
    const filteredUserIds = getFilteredUsers().map((u) => u.id)
    setSelectedUsers((prev) => (prev.length === filteredUserIds.length ? [] : filteredUserIds))
  }

  const exportUsers = () => {
    const csvContent = [
      ["ID", "Nom", "Email", "Rôle", "Statut", "Dernière connexion"],
      ...getFilteredUsers().map((user) => [user.id, user.name, user.email, user.role, user.status, user.lastLogin]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `utilisateurs_${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const resetUserPassword = (userId) => {
    const newPassword = generatePassword()
    setUsers(users.map((u) => (u.id === userId ? { ...u, password: newPassword } : u)))
    alert(`Nouveau mot de passe généré: ${newPassword}`)
  }

  const handleEditUser = (user) => {
    setEditingUser({ ...user })
    setIsEditDialogOpen(true)
  }

  const handleToggleStatus = (userId) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u)))
  }

  const getUserStats = () => {
    const stats = {
      total: users.length,
      admins: users.filter((u) => u.role === "admin").length,
      directors: users.filter((u) => u.role === "director").length,
      teachers: users.filter((u) => u.role === "teacher").length,
      students: users.filter((u) => u.role === "student").length,
      active: users.filter((u) => u.status === "active").length,
      inactive: users.filter((u) => u.status === "inactive").length,
    }
    return stats
  }

  const stats = getUserStats()

  const getRoleLabel = (role) => {
    const roleInfo = availableRoles.find((r) => r.value === role)
    return roleInfo ? roleInfo.label : "Inconnu"
  }

  const getRoleColor = (role) => {
    const roleInfo = availableRoles.find((r) => r.value === role)
    return roleInfo ? roleInfo.color : "bg-gray-500"
  }

  if (!currentAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Vérification des permissions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-to-r from-red-500 to-orange-600 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Administration Système</h1>
                <p className="text-sm text-gray-600">{currentAdmin.name} - Gestion complète des utilisateurs</p>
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
                <Button variant="outline" size="sm">
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Total Utilisateurs</p>
                  <p className="text-3xl font-bold">{stats.total}</p>
                </div>
                <Database className="w-12 h-12 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Comptes Actifs</p>
                  <p className="text-3xl font-bold">{stats.active}</p>
                </div>
                <UserCheck className="w-12 h-12 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Enseignants</p>
                  <p className="text-3xl font-bold">{stats.teachers}</p>
                </div>
                <Users className="w-12 h-12 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white transform hover:scale-105 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100">Élèves</p>
                  <p className="text-3xl font-bold">{stats.students}</p>
                </div>
                <GraduationCap className="w-12 h-12 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-6">
          <div className="flex justify-between items-center">
            <TabsList className="bg-white/80 backdrop-blur-sm">
              <TabsTrigger value="users" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Gestion Utilisateurs
              </TabsTrigger>
              <TabsTrigger value="system" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Système
              </TabsTrigger>
              <TabsTrigger value="logs" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Journaux
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center space-x-4">
              <Input
                placeholder="Rechercher un utilisateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 bg-white/80 backdrop-blur-sm"
              />
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-48 bg-white/80 backdrop-blur-sm">
                  <SelectValue placeholder="Filtrer par rôle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les rôles</SelectItem>
                  {availableRoles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      <div className="flex items-center gap-2">
                        <role.icon className="w-4 h-4" />
                        {role.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Enhanced Users Management Tab */}
          <TabsContent value="users">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5" />
                      Gestion Avancée des Utilisateurs
                    </CardTitle>
                    <CardDescription>Créer, modifier, supprimer et gérer tous les types d'utilisateurs</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={exportUsers}>
                      <Download className="w-4 h-4 mr-2" />
                      Exporter CSV
                    </Button>
                    {selectedUsers.length > 0 && (
                      <Dialog open={isBulkDialogOpen} onOpenChange={setIsBulkDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4 mr-2" />
                            Actions groupées ({selectedUsers.length})
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Actions groupées</DialogTitle>
                            <DialogDescription>
                              Appliquer une action à {selectedUsers.length} utilisateur(s) sélectionné(s)
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <Select value={bulkAction} onValueChange={setBulkAction}>
                              <SelectTrigger>
                                <SelectValue placeholder="Choisir une action" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="activate">Activer les comptes</SelectItem>
                                <SelectItem value="deactivate">Désactiver les comptes</SelectItem>
                                <SelectItem value="reset-password">Réinitialiser les mots de passe</SelectItem>
                                <SelectItem value="delete">Supprimer les comptes</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" onClick={() => setIsBulkDialogOpen(false)}>
                              Annuler
                            </Button>
                            <Button onClick={handleBulkAction} disabled={!bulkAction}>
                              Appliquer
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                      <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Nouvel Utilisateur
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Ajouter un Utilisateur</DialogTitle>
                          <DialogDescription>Créez un nouveau compte utilisateur pour le système</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="role">Rôle *</Label>
                              <Select
                                value={newUser.role}
                                onValueChange={(value) => setNewUser({ ...newUser, role: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Sélectionnez un rôle" />
                                </SelectTrigger>
                                <SelectContent>
                                  {availableRoles.map((role) => (
                                    <SelectItem key={role.value} value={role.value}>
                                      <div className="flex items-center gap-2">
                                        <role.icon className="w-4 h-4" />
                                        {role.label}
                                      </div>
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="name">Nom complet *</Label>
                              <Input
                                id="name"
                                value={newUser.name}
                                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                placeholder="Nom et prénom"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="username">Nom d'utilisateur</Label>
                              <Input
                                id="username"
                                value={newUser.username}
                                onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                                placeholder="Auto-généré si vide"
                              />
                            </div>
                            <div>
                              <Label htmlFor="email">Email *</Label>
                              <Input
                                id="email"
                                type="email"
                                value={newUser.email}
                                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                placeholder="email@akournam2a.ga"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="phone">Téléphone</Label>
                              <Input
                                id="phone"
                                value={newUser.phone}
                                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                                placeholder="+241 06 12 34 56"
                              />
                            </div>
                            <div>
                              <Label htmlFor="password">Mot de passe</Label>
                              <Input
                                id="password"
                                type="password"
                                value={newUser.password}
                                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                placeholder="Auto-généré si vide"
                              />
                            </div>
                          </div>

                          {/* Champs spécifiques selon le rôle */}
                          {(newUser.role === "teacher" || newUser.role === "student") && (
                            <div>
                              <Label htmlFor="class">Classe</Label>
                              <Select
                                value={newUser.class}
                                onValueChange={(value) => setNewUser({ ...newUser, class: value })}
                              >
                                <SelectTrigger>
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
                          )}

                          {newUser.role === "director" && (
                            <div>
                              <Label htmlFor="school">École</Label>
                              <Input
                                id="school"
                                value={newUser.school}
                                onChange={(e) => setNewUser({ ...newUser, school: e.target.value })}
                                placeholder="Nom de l'établissement"
                              />
                            </div>
                          )}

                          {/* Enhanced form fields for student-specific information */}
                          {newUser.role === "student" && (
                            <>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="parentName">Nom du parent/tuteur *</Label>
                                  <Input
                                    id="parentName"
                                    value={newUser.parentName}
                                    onChange={(e) => setNewUser({ ...newUser, parentName: e.target.value })}
                                    placeholder="Nom du parent ou tuteur"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="dateOfBirth">Date de naissance *</Label>
                                  <Input
                                    id="dateOfBirth"
                                    type="date"
                                    value={newUser.dateOfBirth}
                                    onChange={(e) => setNewUser({ ...newUser, dateOfBirth: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div>
                                <Label htmlFor="address">Adresse complète *</Label>
                                <Input
                                  id="address"
                                  value={newUser.address}
                                  onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
                                  placeholder="Adresse de résidence"
                                />
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                            Annuler
                          </Button>
                          <Button onClick={handleAddUser}>
                            <Save className="w-4 h-4 mr-2" />
                            Créer
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-4">
                    <Input
                      placeholder="Rechercher par nom, email ou rôle..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64"
                    />
                    <Select value={selectedRole} onValueChange={setSelectedRole}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tous les rôles ({stats.total})</SelectItem>
                        <SelectItem value="admin">Administrateurs ({stats.admins})</SelectItem>
                        <SelectItem value="director">Directeurs ({stats.directors})</SelectItem>
                        <SelectItem value="teacher">Enseignants ({stats.teachers})</SelectItem>
                        <SelectItem value="student">Élèves ({stats.students})</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={handleSelectAll}>
                      {selectedUsers.length === getFilteredUsers().length ? "Désélectionner tout" : "Sélectionner tout"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {getFilteredUsers().map((user) => (
                    <div
                      key={user.id}
                      className={`p-4 border rounded-lg transition-all duration-300 ${
                        selectedUsers.includes(user.id) ? "bg-blue-50 border-blue-200" : "bg-white/50 hover:bg-white/70"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.id)}
                            onChange={() => handleSelectUser(user.id)}
                            className="w-4 h-4 text-blue-600"
                          />
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${getRoleColor(user.role)}`}
                          >
                            {user.name
                              .split(" ")
                              .slice(-2)
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                              {user.name}
                              <Badge
                                variant={user.status === "active" ? "default" : "secondary"}
                                className={
                                  user.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                }
                              >
                                {user.status === "active" ? "Actif" : "Inactif"}
                              </Badge>
                            </h3>
                            <p className="text-sm text-gray-600">
                              {user.email} • {user.phone} • {getRoleLabel(user.role)}
                            </p>
                            <p className="text-xs text-gray-500">
                              Créé le {user.dateCreated} • Dernière connexion: {user.lastLogin}
                            </p>
                            {user.class && <p className="text-xs text-blue-600">Classe: {user.class}</p>}
                            {user.school && <p className="text-xs text-purple-600">{user.school}</p>}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => resetUserPassword(user.id)}
                            className="text-orange-600 hover:text-orange-700"
                          >
                            <Key className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleToggleStatus(user.id)}
                            className={user.status === "active" ? "text-red-600" : "text-green-600"}
                          >
                            {user.status === "active" ? (
                              <UserX className="w-4 h-4" />
                            ) : (
                              <UserCheck className="w-4 h-4" />
                            )}
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleEditUser(user)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-red-600 hover:text-red-700 bg-transparent"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Supprimer l'utilisateur</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr de vouloir supprimer {user.name} ? Cette action est irréversible et
                                  supprimera toutes les données associées.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteUser(user.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Supprimer
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>Configuration Système</CardTitle>
                  <CardDescription>Paramètres généraux du système</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Informations Système</h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Version:</strong> 1.0.0
                      </p>
                      <p>
                        <strong>Base de données:</strong> LocalStorage
                      </p>
                      <p>
                        <strong>Dernière sauvegarde:</strong> {new Date().toLocaleDateString("fr-FR")}
                      </p>
                      <p>
                        <strong>Utilisateurs totaux:</strong> {stats.total}
                      </p>
                    </div>
                  </div>
                  <Button className="w-full">
                    <Database className="w-4 h-4 mr-2" />
                    Sauvegarder les données
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle>Statistiques Détaillées</CardTitle>
                  <CardDescription>Répartition des utilisateurs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {availableRoles.map((role) => {
                      const count = users.filter((u) => u.role === role.value).length
                      const percentage = stats.total > 0 ? ((count / stats.total) * 100).toFixed(1) : 0
                      return (
                        <div key={role.value} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 ${role.color} rounded-full flex items-center justify-center`}>
                              <role.icon className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-medium">{role.label}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{count}</p>
                            <p className="text-xs text-gray-500">{percentage}%</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Logs Tab */}
          <TabsContent value="logs">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle>Journaux d'Activité</CardTitle>
                <CardDescription>Historique des actions système</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border-l-4 border-green-500 bg-green-50 rounded">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-green-800">Utilisateur créé</p>
                        <p className="text-sm text-green-600">Nouvel enseignant ajouté: Prof. Marie MBADINGA</p>
                      </div>
                      <span className="text-xs text-green-500">Il y a 2h</span>
                    </div>
                  </div>
                  <div className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-blue-800">Connexion système</p>
                        <p className="text-sm text-blue-600">Administrateur connecté</p>
                      </div>
                      <span className="text-xs text-blue-500">Il y a 5h</span>
                    </div>
                  </div>
                  <div className="p-3 border-l-4 border-orange-500 bg-orange-50 rounded">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-orange-800">Modification utilisateur</p>
                        <p className="text-sm text-orange-600">Profil modifié: Prof. Jean NZIGOU</p>
                      </div>
                      <span className="text-xs text-orange-500">Hier</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Edit User Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Modifier l'Utilisateur</DialogTitle>
              <DialogDescription>Modifiez les informations de l'utilisateur</DialogDescription>
            </DialogHeader>
            {editingUser && (
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-name">Nom complet</Label>
                    <Input
                      id="edit-name"
                      value={editingUser.name}
                      onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-username">Nom d'utilisateur</Label>
                    <Input
                      id="edit-username"
                      value={editingUser.username}
                      onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-email">Email</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      value={editingUser.email}
                      onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-phone">Téléphone</Label>
                    <Input
                      id="edit-phone"
                      value={editingUser.phone}
                      onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-role">Rôle</Label>
                    <Select
                      value={editingUser.role}
                      onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {availableRoles.map((role) => (
                          <SelectItem key={role.value} value={role.value}>
                            <div className="flex items-center gap-2">
                              <role.icon className="w-4 h-4" />
                              {role.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-password">Nouveau mot de passe</Label>
                    <div className="relative">
                      <Input
                        id="edit-password"
                        type={showPassword ? "text" : "password"}
                        value={editingUser.password}
                        onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                </div>

                {(editingUser.role === "teacher" || editingUser.role === "student") && (
                  <div>
                    <Label htmlFor="edit-class">Classe</Label>
                    <Select
                      value={editingUser.class || ""}
                      onValueChange={(value) => setEditingUser({ ...editingUser, class: value })}
                    >
                      <SelectTrigger>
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
                )}
              </div>
            )}
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Annuler
              </Button>
              <Button onClick={handleUpdateUser}>
                <Save className="w-4 h-4 mr-2" />
                Sauvegarder
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
