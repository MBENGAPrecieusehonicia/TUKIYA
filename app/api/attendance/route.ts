import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentId, date, status, reason } = body;

    if (!studentId || !date || !status) {
      return NextResponse.json({ error: 'studentId, date, and status are required' }, { status: 400 });
    }

    // Vérifier si l'élève existe
    const student = await prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 400 });
    }

    // Vérifier si le statut est valide
    if (!['PRESENT', 'ABSENT'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status. Must be PRESENT or ABSENT' }, { status: 400 });
    }

    const newAttendance = await prisma.attendance.create({
      data: {
        studentId,
        date: new Date(date), // Assurez-vous que la date est un objet Date
        status,
        reason: status === 'ABSENT' ? reason : null, // La raison n'est pertinente que pour les absences
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } },
            class: { select: { name: true } },
          },
        },
      },
    });

    return NextResponse.json(newAttendance, { status: 201 });
  } catch (error) {
    console.error('Error creating attendance record:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const attendanceRecords = await prisma.attendance.findMany({
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } },
            class: { select: { name: true } },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });
    return NextResponse.json(attendanceRecords, { status: 200 });
  } catch (error) {
    console.error('Error fetching attendance records:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}