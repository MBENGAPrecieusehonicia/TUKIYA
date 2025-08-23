import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { attendanceId } = body;

    if (!attendanceId) {
      return NextResponse.json({ error: 'attendanceId is required' }, { status: 400 });
    }

    const updatedAttendance = await prisma.attendance.update({
      where: {
        id: attendanceId,
      },
      data: {
        alertSent: true,
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            class: { select: { name: true } },
          },
        },
      },
    });

    return NextResponse.json({
      message: 'Absence alert marked as sent',
      attendance: updatedAttendance,
    }, { status: 200 });
  } catch (error) {
    console.error('Error marking absence alert as sent:', error);
    if (error instanceof Error && 'code' in error && (error as any).code === 'P2025') {
        return NextResponse.json({ error: 'Attendance record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
