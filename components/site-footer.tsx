import { GraduationCap, Mail, Phone, MapPin, ExternalLink } from "lucide-react"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 py-12 text-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-600 p-2 text-white shadow-lg">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Tukiya
                </h3>
                <p className="text-sm font-bold text-transparent bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text tracking-widest">
                  𝐆𝐀𝐁𝐎𝐍 - Transmettre le Savoir
                </p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              Système de gestion éducative moderne pour l'École Publique Akournam 2 A. Facilitant l'administration, le
              suivi pédagogique et la communication école-famille.
            </p>
            <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-medium">
              <span>🇬🇦</span>
              <span>République Gabonaise - Union • Travail • Justice</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Accès Rapide</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/admin-dashboard"
                  className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="h-3 w-3" />
                  Administration
                </Link>
              </li>
              <li>
                <Link
                  href="/director-dashboard"
                  className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="h-3 w-3" />
                  Espace Directrice
                </Link>
              </li>
              <li>
                <Link
                  href="/teacher-dashboard"
                  className="text-gray-600 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="h-3 w-3" />
                  Espace Enseignant
                </Link>
              </li>
              <li>
                <Link
                  href="/admin-settings"
                  className="text-gray-600 hover:text-orange-600 dark:text-gray-400 dark:hover:text-orange-400 transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="h-3 w-3" />
                  Paramètres
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Contact École</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span>Akournam, Libreville</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Phone className="h-4 w-4 text-green-500" />
                <span>+241 01 XX XX XX</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Mail className="h-4 w-4 text-purple-500" />
                <span>contact@akournam2a.ga</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} École Publique Akournam 2 A - Tous droits réservés
            </div>
            <div className="flex items-center gap-4 text-gray-500 dark:text-gray-500">
              <span>Tukiya v1.0</span>
              <span>•</span>
              <span>Système Éducatif Gabonais</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
