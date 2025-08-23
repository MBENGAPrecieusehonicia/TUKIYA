import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, fileUrl, fileType, uploadedById } = body;

    if (!title || !fileUrl || !uploadedById) {
      return NextResponse.json({ error: 'Title, fileUrl, and uploadedById are required' }, { status: 400 });
    }

    // Vérifier si l'utilisateur qui télécharge existe
    const uploader = await prisma.user.findUnique({ where: { id: uploadedById } });
    if (!uploader) {
      return NextResponse.json({ error: 'Uploader user not found' }, { status: 400 });
    }

    const newDocument = await prisma.document.create({
      data: {
        title,
        description,
        fileUrl,
        fileType,
        uploadedById,
      },
      include: {
        uploadedBy: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    });

    return NextResponse.json(newDocument, { status: 201 });
  } catch (error) {
    console.error('Error creating document metadata:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const documents = await prisma.document.findMany({
      include: {
        uploadedBy: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(documents, { status: 200 });
  } catch (error) {
    console.error('Error fetching document metadata:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
