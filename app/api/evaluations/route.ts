import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentId, teacherId, score, subject, evaluation } = body;

    if (!studentId || !teacherId || score === undefined || !subject || !evaluation) {
      return NextResponse.json({ error: 'studentId, teacherId, score, subject, and evaluation are required' }, { status: 400 });
    }

    // Vérifier si l'élève existe
    const student = await prisma.student.findUnique({
      where: { id: studentId },
    });
    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 400 });
    }

    // Vérifier si l'enseignant existe
    const teacher = await prisma.teacher.findUnique({
      where: { id: teacherId },
    });
    if (!teacher) {
      return NextResponse.json({ error: 'Teacher not found' }, { status: 400 });
    }

    const newGrade = await prisma.grade.create({
      data: {
        studentId,
        teacherId,
        score,
        subject,
        evaluation,
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } },
          },
        },
        teacher: {
          include: {
            user: { select: { firstName: true, lastName: true } },
          },
        },
      },
    });

    return NextResponse.json(newGrade, { status: 201 });
  } catch (error) {
    console.error('Error creating grade:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const grades = await prisma.grade.findMany({
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } },
          },
        },
        teacher: {
          include: {
            user: { select: { firstName: true, lastName: true } },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(grades, { status: 200 });
  } catch (error) {
    console.error('Error fetching grades:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}