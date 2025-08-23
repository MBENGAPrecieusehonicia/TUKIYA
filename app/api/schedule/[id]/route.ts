import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const scheduleEntry = await prisma.scheduleEntry.findUnique({
      where: {
        id: id,
      },
      include: {
        classe: { select: { name: true } },
        teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
    });

    if (!scheduleEntry) {
      return NextResponse.json({ error: 'Schedule entry not found' }, { status: 404 });
    }

    return NextResponse.json(scheduleEntry, { status: 200 });
  } catch (error) {
    console.error('Error fetching schedule entry by ID:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { classId, teacherId, subject, dayOfWeek, startTime, endTime } = body;

    const updates: { [key: string]: any } = {};
    if (classId) {
      const classe = await prisma.classe.findUnique({ where: { id: classId } });
      if (!classe) return NextResponse.json({ error: 'Class not found' }, { status: 400 });
      updates.classId = classId;
    }
    if (teacherId) {
      const teacher = await prisma.teacher.findUnique({ where: { id: teacherId } });
      if (!teacher) return NextResponse.json({ error: 'Teacher not found' }, { status: 400 });
      updates.teacherId = teacherId;
    }
    if (subject) updates.subject = subject;
    if (dayOfWeek !== undefined) updates.dayOfWeek = dayOfWeek;
    if (startTime) updates.startTime = new Date(startTime);
    if (endTime) updates.endTime = new Date(endTime);

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    const updatedScheduleEntry = await prisma.scheduleEntry.update({
      where: {
        id: id,
      },
      data: updates,
      include: {
        classe: { select: { name: true } },
        teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
    });

    return NextResponse.json(updatedScheduleEntry, { status: 200 });
  } catch (error) {
    console.error('Error updating schedule entry:', error);
    if (error instanceof Error && 'code' in error && (error as any).code === 'P2025') {
        return NextResponse.json({ error: 'Schedule entry not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    await prisma.scheduleEntry.delete({
      where: {
        id: id,
      },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Error deleting schedule entry:', error);
    if (error instanceof Error && 'code' in error && (error as any).code === 'P2025') {
        return NextResponse.json({ error: 'Schedule entry not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
