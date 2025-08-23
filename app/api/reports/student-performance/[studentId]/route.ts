import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request, { params }: { params: { studentId: string } }) {
  try {
    const { studentId } = params;

    // Vérifier si l'élève existe
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
        class: { select: { name: true } },
      },
    });

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }

    // Récupérer toutes les notes de l'élève
    const grades = await prisma.grade.findMany({
      where: {
        studentId: studentId,
      },
      orderBy: {
        createdAt: 'asc',
      },
      include: {
        teacher: {
          include: {
            user: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    return NextResponse.json({
      studentInfo: student,
      grades: grades,
    }, { status: 200 });
  } catch (error) {
    console.error('Error fetching student performance data:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
