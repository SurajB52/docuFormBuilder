import { prisma } from '@/app/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const docs = await prisma.document.findMany({ select: { id: true, title: true } });
  return NextResponse.json(docs);
}

export async function POST(request: Request) {
  const body = await request.json();
  const doc = await prisma.document.create({
    data: {
      title: body.title ?? 'Untitled',
      slug: body.slug,
      contentJson: { type: 'doc', content: [{ type: 'paragraph' }] },
    },
  });
  return NextResponse.json(doc, { status: 201 });
}


