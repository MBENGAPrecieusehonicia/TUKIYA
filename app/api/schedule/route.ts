import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { classId, teacherId, subject, dayOfWeek, startTime, endTime } = body;

    if (!classId || !teacherId || !subject || dayOfWeek === undefined || !startTime || !endTime) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Vérifier si la classe existe
    const classe = await prisma.classe.findUnique({ where: { id: classId } });
    if (!classe) {
      return NextResponse.json({ error: 'Class not found' }, { status: 400 });
    }

    // Vérifier si l'enseignant existe
    const teacher = await prisma.teacher.findUnique({ where: { id: teacherId } });
    if (!teacher) {
      return NextResponse.json({ error: 'Teacher not found' }, { status: 400 });
    }

    const newScheduleEntry = await prisma.scheduleEntry.create({
      data: {
        classId,
        teacherId,
        subject,
        dayOfWeek,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
      },
      include: {
        classe: { select: { name: true } },
        teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
    });

    return NextResponse.json(newScheduleEntry, { status: 201 });
  } catch (error) {
    console.error('Error creating schedule entry:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const scheduleEntries = await prisma.scheduleEntry.findMany({
      include: {
        classe: { select: { name: true } },
        teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
      orderBy: [
        { dayOfWeek: 'asc' },
        { startTime: 'asc' },
      ],
    });
    return NextResponse.json(scheduleEntries, { status: 200 });
  } catch (error) {
    console.error('Error fetching schedule entries:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
