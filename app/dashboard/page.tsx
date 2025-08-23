"use client"

import { useAuth } from "@/context/AuthContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react";
import fetchJson from "@/lib/fetchJson";

type Summary = {
  totalUsers: number;
  totalStudents: number;
  totalClasses: number;
  totalTeachers: number;
};

export default function Dashboard() {
  const { user, loading } = useAuth()
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    const getSummary = async () => {
      try {
        const summaryData = await fetchJson<Summary>('/api/dashboard/summary');
        if (summaryData) {
          setSummary(summaryData);
        }
      } catch (error) {
        console.error("Failed to fetch summary:", error);
      }
    };

    if (user) {
      getSummary();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Accès non autorisé</CardTitle>
            <p>Veuillez vous connecter pour accéder au dashboard.</p>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Tableau de bord</h1>
      {summary ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>Utilisateurs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{summary.totalUsers}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Étudiants</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{summary.totalStudents}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{summary.totalClasses}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Enseignants</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{summary.totalTeachers}</p>
            </CardContent>
          </Card>
        </div>
      ) : (
        <p>Chargement des données du tableau de bord...</p>
      )}
    </div>
  )
}
