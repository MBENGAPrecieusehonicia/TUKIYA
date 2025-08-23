import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    const startDateParam = searchParams.get('startDate');
    const endDateParam = searchParams.get('endDate');

    const where: any = {};

    if (studentId) {
      where.studentId = studentId;
    }

    if (startDateParam || endDateParam) {
      where.date = {};
      if (startDateParam) {
        where.date.gte = new Date(startDateParam);
      }
      if (endDateParam) {
        where.date.lte = new Date(endDateParam);
      }
    }

    const attendanceRecords = await prisma.attendance.findMany({
      where,
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            class: { select: { name: true } },
          },
        },
      },
      orderBy: {
        date: 'asc',
      },
    });

    // Calcul des statistiques
    let totalRecords = attendanceRecords.length;
    let presentCount = 0;
    let absentCount = 0;

    attendanceRecords.forEach(record => {
      if (record.status === 'PRESENT') {
        presentCount++;
      } else if (record.status === 'ABSENT') {
        absentCount++;
      }
    });

    return NextResponse.json({
      summary: {
        totalRecords,
        presentCount,
        absentCount,
      },
      details: attendanceRecords,
    }, { status: 200 });
  } catch (error) {
    console.error('Error generating attendance report:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
