import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const [
      totalUsers,
      totalStudents,
      totalClasses,
      totalTeachers,
      usersByRole,
    ] = await prisma.$transaction([
      prisma.user.count(),
      prisma.student.count(),
      prisma.classe.count(),
      prisma.teacher.count(),
      prisma.user.groupBy({
        by: ['role'],
        _count: { _all: true },
        orderBy: { role: 'asc' },
      }),
    ]);

    const summary = {
      totalUsers,
      totalStudents,
      totalClasses,
      totalTeachers,
      usersByRole: usersByRole.map(item => ({ role: item.role, count: (item._count as { _all: number })._all })),
    };

    return NextResponse.json(summary, { status: 200 });
  } catch (error) {
    console.error('Error fetching dashboard summary:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
