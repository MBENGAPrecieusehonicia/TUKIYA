import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, classId } = body;

    if (!userId || !classId) {
      return NextResponse.json({ error: 'userId and classId are required' }, { status: 400 });
    }

    // Vérifier si l'utilisateur existe et a le rôle APPRENANT
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.role !== 'APPRENANT') {
      return NextResponse.json({ error: 'User not found or not an APPRENANT' }, { status: 400 });
    }

    // Vérifier si la classe existe
    const classe = await prisma.classe.findUnique({
      where: { id: classId },
    });

    if (!classe) {
      return NextResponse.json({ error: 'Class not found' }, { status: 400 });
    }

    // Vérifier si un Student existe déjà pour cet userId (userId est unique dans Student)
    const existingStudent = await prisma.student.findUnique({
      where: { userId: userId },
    });

    if (existingStudent) {
      return NextResponse.json({ error: 'Student already exists for this user' }, { status: 409 });
    }

    const newStudent = await prisma.student.create({
      data: {
        userId,
        classId,
      },
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true, role: true },
        },
        class: true,
      },
    });

    return NextResponse.json(newStudent, { status: 201 });
  } catch (error) {
    console.error('Error creating student:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true, role: true },
        },
        class: true,
      },
    });
    return NextResponse.json(students, { status: 200 });
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}