import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const attendance = await prisma.attendance.findUnique({
      where: {
        id: id,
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

    if (!attendance) {
      return NextResponse.json({ error: 'Attendance record not found' }, { status: 404 });
    }

    return NextResponse.json(attendance, { status: 200 });
  } catch (error) {
    console.error('Error fetching attendance record by ID:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { date, status, reason } = body;

    const updates: { [key: string]: any } = {};
    if (date) updates.date = new Date(date);
    if (status) {
      if (!['PRESENT', 'ABSENT'].includes(status)) {
        return NextResponse.json({ error: 'Invalid status. Must be PRESENT or ABSENT' }, { status: 400 });
      }
      updates.status = status;
    }
    // La raison n'est pertinente que pour les absences
    if (status === 'ABSENT') {
      updates.reason = reason;
    } else if (status === 'PRESENT') {
      updates.reason = null; // Supprimer la raison si le statut devient PRESENT
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    const updatedAttendance = await prisma.attendance.update({
      where: {
        id: id,
      },
      data: updates,
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } },
            class: { select: { name: true } },
          },
        },
      },
    });

    return NextResponse.json(updatedAttendance, { status: 200 });
  } catch (error) {
    console.error('Error updating attendance record:', error);
    if (error instanceof Error && 'code' in error && (error as any).code === 'P2025') {
        return NextResponse.json({ error: 'Attendance record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    await prisma.attendance.delete({
      where: {
        id: id,
      },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Error deleting attendance record:', error);
    if (error instanceof Error && 'code' in error && (error as any).code === 'P2025') {
        return NextResponse.json({ error: 'Attendance record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
