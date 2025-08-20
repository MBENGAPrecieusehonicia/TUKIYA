import type React from "react"
import { School, Award, BookOpen, Users, Calendar } from "lucide-react"

export const getSubjectsByLevel = (classLevel: number) => {
  const baseSubjects = ["Français", "Mathématiques", "Éducation Civique", "Éducation Physique"]

  if (classLevel <= 3) {
    // CP1, CP2, CE1 - Matières de base
    return [...baseSubjects, "Lecture", "Écriture", "Calcul", "Éveil", "Arts Plastiques", "Musique"]
  } else {
    // CE2, CM1, CM2 - Matières avancées
    return [...baseSubjects, "Histoire-Géographie", "Sciences Naturelles", "Arts Plastiques", "Musique"]
  }
}

export const getClassSpecificHeader = (className: string) => {
  const level = Number.parseInt(className.replace(/[^0-9]/g, ""))
  const colors = {
    1: "from-pink-500 to-pink-600", // CP1
    2: "from-orange-500 to-orange-600", // CP2
    3: "from-yellow-500 to-yellow-600", // CE1
    4: "from-green-500 to-green-600", // CE2
    5: "from-blue-500 to-blue-600", // CM1
    6: "from-purple-500 to-purple-600", // CM2
  }

  return {
    color: colors[level] || "from-gray-500 to-gray-600",
    icon: level <= 2 ? BookOpen : level <= 4 ? Users : Award,
    description: level <= 2 ? "Apprentissage Fondamental" : level <= 4 ? "Consolidation" : "Préparation au Collège",
  }
}

interface BulletinTemplateProps {
  student: any
  classInfo: string
  teacher: string
  trimester: string
  classLevel: number
}

export const BulletinTemplate: React.FC<BulletinTemplateProps> = ({
  student,
  classInfo,
  teacher,
  trimester,
  classLevel,
}) => {
  const classHeader = getClassSpecificHeader(classInfo)
  const IconComponent = classHeader.icon
  const subjects = getSubjectsByLevel(classLevel)

  const getLevelBadge = (level: string) => {
    const levelColors = {
      "Très Bien": "bg-green-600",
      Bien: "bg-blue-600",
      "Assez Bien": "bg-yellow-600",
      Passable: "bg-orange-600",
      Insuffisant: "bg-red-600",
    }

    return (
      <span
        className={`inline-block px-2 py-1 rounded text-xs font-medium ${levelColors[level] || "bg-gray-600"} text-white`}
      >
        {level}
      </span>
    )
  }

  const attendanceRate = student.attendance
    ? ((student.attendance.present / student.attendance.total) * 100).toFixed(1)
    : "95.0"

  return (
    <div className="bg-white p-8 max-w-4xl mx-auto shadow-lg print:shadow-none">
      {/* En-tête officiel avec devise du Gabon */}
      <div className={`bg-gradient-to-r ${classHeader.color} text-white p-6 rounded-t-lg mb-6`}>
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white p-3 rounded-full mr-4">
              <School className="w-8 h-8 text-gray-800" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">RÉPUBLIQUE GABONAISE</h1>
              <p className="text-lg font-semibold italic">"Unité - Travail - Progrès"</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mt-4">
            <h2 className="text-xl font-bold">ÉCOLE PUBLIQUE AKOURNAM 2 A</h2>
            <p className="text-sm opacity-90">Quartier Akournam - Libreville, Gabon</p>
            <div className="flex items-center justify-center mt-3">
              <IconComponent className="w-5 h-5 mr-2" />
              <span className="font-semibold">{classHeader.description}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Titre du bulletin spécifique à la classe */}
      <div className="text-center mb-6">
        <div className={`inline-block bg-gradient-to-r ${classHeader.color} text-white px-6 py-3 rounded-lg`}>
          <h3 className="text-xl font-bold">BULLETIN SCOLAIRE - CLASSE {classInfo}</h3>
          <p className="text-sm opacity-90">{trimester} - Année Scolaire 2025-2026</p>
        </div>
      </div>

      {/* Informations élève enrichies */}
      <div className="grid grid-cols-2 gap-8 mb-6">
        <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
          <h3 className="font-bold text-gray-800 border-b-2 border-gray-300 pb-2 flex items-center">
            <Users className="w-4 h-4 mr-2" />
            INFORMATIONS ÉLÈVE
          </h3>
          <p>
            <span className="font-semibold">Nom et Prénom:</span> {student.name}
          </p>
          <p>
            <span className="font-semibold">Date de naissance:</span> {student.dateOfBirth || "15/03/2018"}
          </p>
          <p>
            <span className="font-semibold">Âge:</span> {student.age || "7"} ans
          </p>
          <p>
            <span className="font-semibold">Lieu de naissance:</span> {student.placeOfBirth || "Libreville"}
          </p>
          <p>
            <span className="font-semibold">Classe:</span> {classInfo}
          </p>
          <p>
            <span className="font-semibold">Matricule:</span> {student.studentNumber || `${classInfo}-001-2025`}
          </p>
          <p>
            <span className="font-semibold">Enseignant(e):</span> {teacher}
          </p>
        </div>
        <div className="space-y-3 bg-blue-50 p-4 rounded-lg">
          <h3 className="font-bold text-gray-800 border-b-2 border-blue-300 pb-2 flex items-center">
            <School className="w-4 h-4 mr-2" />
            RESPONSABLE LÉGAL
          </h3>
          <p>
            <span className="font-semibold">Nom:</span> {student.parentName || "Parent Responsable"}
          </p>
          <p>
            <span className="font-semibold">Téléphone:</span> {student.parentPhone || "+241 06 12 34 56"}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {student.parentEmail || "parent@email.com"}
          </p>
          <p>
            <span className="font-semibold">Adresse:</span> {student.address || "Quartier Akournam, Libreville"}
          </p>
          <div className="mt-4 bg-white p-3 rounded">
            <h4 className="font-semibold text-gray-700 flex items-center mb-2">
              <Calendar className="w-4 h-4 mr-2" />
              ASSIDUITÉ
            </h4>
            <p>
              Présences: {student.attendance?.present || 45}/{student.attendance?.total || 50}
            </p>
            <p>Taux de présence: {attendanceRate}%</p>
            <p>Retards: {student.attendance?.late || 2}</p>
          </div>
        </div>
      </div>

      {/* Matières spécifiques au niveau */}
      <div className="mb-6">
        <h3 className="font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-4 flex items-center">
          <BookOpen className="w-5 h-5 mr-2" />
          ÉVALUATIONS PAR MATIÈRE - NIVEAU {classInfo}
        </h3>

        {/* Légende des paliers */}
        <div className="mb-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border">
          <h4 className="font-bold text-gray-800 mb-3">PALIERS D'ÉVALUATION GABONAIS</h4>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
            {[
              { name: "Très Bien", desc: "16-20/20", color: "bg-green-600" },
              { name: "Bien", desc: "14-15/20", color: "bg-blue-600" },
              { name: "Assez Bien", desc: "12-13/20", color: "bg-yellow-600" },
              { name: "Passable", desc: "10-11/20", color: "bg-orange-600" },
              { name: "Insuffisant", desc: "0-9/20", color: "bg-red-600" },
            ].map((level) => (
              <div key={level.name} className="flex items-center space-x-2 bg-white p-2 rounded border">
                <div className={`w-4 h-4 rounded ${level.color}`}></div>
                <div>
                  <p className="font-semibold">{level.name}</p>
                  <p className="text-gray-600">{level.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Évaluations par matière selon le niveau */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjects.map((subject, index) => {
            const evaluation = student.evaluations?.find((e) => e.subject === subject) || {
              subject,
              level: index % 2 === 0 ? "Bien" : "Assez Bien",
              comment: `Bon travail en ${subject.toLowerCase()}`,
            }

            return (
              <div
                key={subject}
                className="border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className={`bg-gradient-to-r ${classHeader.color} text-white px-4 py-3`}>
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold">{subject}</h4>
                    {getLevelBadge(evaluation.level)}
                  </div>
                </div>
                <div className="p-3 bg-white">
                  <p className="text-sm text-gray-700 italic">"{evaluation.comment}"</p>
                  {evaluation.notes && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {evaluation.notes.slice(0, 3).map((note, noteIndex) => (
                        <span key={noteIndex} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {note.evaluation}: {getLevelBadge(note.level)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Appréciation générale adaptée au niveau */}
      <div className="mb-8">
        <h3 className="font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-3">
          APPRÉCIATION GÉNÉRALE - {classHeader.description}
        </h3>
        <div
          className={`bg-gradient-to-r ${classHeader.color} bg-opacity-10 p-4 rounded-lg border-l-4`}
          style={{
            borderLeftColor: classHeader.color.includes("pink")
              ? "#ec4899"
              : classHeader.color.includes("orange")
                ? "#f97316"
                : classHeader.color.includes("yellow")
                  ? "#eab308"
                  : classHeader.color.includes("green")
                    ? "#22c55e"
                    : classHeader.color.includes("blue")
                      ? "#3b82f6"
                      : "#a855f7",
          }}
        >
          <p className="text-gray-800 italic font-medium">
            "
            {student.generalComment ||
              (classLevel <= 2
                ? "Élève appliqué qui progresse bien dans les apprentissages fondamentaux."
                : classLevel <= 4
                  ? "Bon élève qui consolide ses acquis avec régularité."
                  : "Élève sérieux qui se prépare bien pour le passage au collège.")}
            "
          </p>
        </div>
      </div>

      {/* Signatures avec devise */}
      <div className="border-t-2 border-gray-300 pt-6">
        <div className="text-center mb-4">
          <p className="text-sm font-semibold text-gray-600 italic">
            "L'Union fait la Force" - Devise de l'École Publique Akournam 2 A
          </p>
        </div>
        <div className="grid grid-cols-3 gap-8 text-center text-sm">
          <div className="bg-gray-50 p-4 rounded">
            <p className="font-semibold mb-8">L'Enseignant(e)</p>
            <p className="border-t-2 border-gray-400 pt-2 font-medium">{teacher}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded">
            <p className="font-semibold mb-8">Le/La Responsable</p>
            <p className="border-t-2 border-blue-400 pt-2">Signature et Date</p>
          </div>
          <div className="bg-green-50 p-4 rounded">
            <p className="font-semibold mb-8">La Directrice</p>
            <p className="border-t-2 border-green-400 pt-2 font-medium">Mme CHANGAUT M Prudence</p>
          </div>
        </div>
      </div>

      {/* Pied de page avec devise du Gabon */}
      <div className="mt-8 pt-4 border-t-2 border-gray-300 text-center">
        <div className={`bg-gradient-to-r ${classHeader.color} text-white p-3 rounded-lg`}>
          <p className="font-bold text-lg">"Unité - Travail - Progrès"</p>
          <p className="text-sm opacity-90">République Gabonaise</p>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          École Publique Akournam 2 A - Bulletin généré le {new Date().toLocaleDateString("fr-FR")}
        </p>
      </div>
    </div>
  )
}
