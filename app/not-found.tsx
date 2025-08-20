"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft, Search, BookOpen, Users, BarChart3, Shield } from "lucide-react"

export default function NotFound() {
  const quickLinks = [
    {
      title: "Administration",
      description: "Gestion complète du système",
      href: "/admin-dashboard",
      icon: Shield,
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Espace Directrice",
      description: "Supervision pédagogique",
      href: "/director-dashboard",
      icon: BarChart3,
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Espace Enseignant",
      description: "Gestion des classes",
      href: "/teacher-dashboard",
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
  ]

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-8">
          <div className="relative mb-6">
            <div className="text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              404
            </div>
            <div className="absolute -top-2 -right-2">
              <Search className="h-8 w-8 text-gray-400 animate-pulse" />
            </div>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">Page introuvable</h1>
          <p className="mb-8 text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            La ressource demandée n'existe pas ou a été déplacée. Utilisez les liens ci-dessous pour naviguer vers les
            sections principales de Tukiya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-3xl">
          {quickLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <Link key={index} href={link.href}>
                <div className="p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50">
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${link.color} rounded-full flex items-center justify-center mb-4 mx-auto`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{link.title}</h3>
                  <p className="text-sm text-gray-600">{link.description}</p>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
              <Home className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="border-2 border-gray-300 hover:border-gray-400 px-6 py-3 font-medium"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Page précédente
          </Button>
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-xl max-w-2xl">
          <BookOpen className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-bold text-gray-900 mb-2">Besoin d'aide ?</h3>
          <p className="text-sm text-gray-700">
            Si vous pensez qu'il s'agit d'une erreur, contactez l'administrateur système ou utilisez les comptes de
            démonstration depuis la page d'accueil.
          </p>
        </div>
      </div>
    </div>
  )
}
