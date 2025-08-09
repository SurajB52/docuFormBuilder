import { prisma } from '@/app/lib/prisma';
import { NextResponse } from 'next/server';

type Params = { params: { id: string } };

export async function GET(_req: Request, { params }: Params) {
  const doc = await prisma.document.findUnique({ where: { id: params.id } });
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(doc);
}

export async function PUT(request: Request, { params }: Params) {
  const body = await request.json();
  const doc = await prisma.document.update({
    where: { id: params.id },
    data: { contentJson: body.contentJson, title: body.title ?? undefined },
  });
  return NextResponse.json(doc);
}


