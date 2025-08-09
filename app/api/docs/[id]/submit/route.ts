import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

type Params = { params: { id: string } };

export async function POST(request: Request, { params }: Params) {
  const body = await request.json();
  const created = await prisma.filledSubmission.create({
    data: { docId: params.id, data: body },
  });
  return NextResponse.json({ id: created.id }, { status: 201 });
}


