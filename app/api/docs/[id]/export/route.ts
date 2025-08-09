import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
// @ts-expect-error html-to-docx has no types
import htmlToDocx from 'html-to-docx';

type Params = { params: { id: string } };

export async function POST(_req: Request, { params }: Params) {
  const doc = await prisma.document.findUnique({ where: { id: params.id } });
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  // Very basic HTML rendering of placeholders for export
  const html = renderHtml(doc.contentJson as any);
  const file = await htmlToDocx(html);
  return new NextResponse(file, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="document-${doc.id}.docx"`,
    },
  });
}

function renderHtml(json: any): string {
  function renderNode(node: any): string {
    if (node.type === 'text') return node.text;
    if (node.type === 'paragraph') return `<p>${(node.content || []).map(renderNode).join('')}</p>`;
    if (node.type === 'formField') return `<span>[${node.attrs?.label || node.attrs?.fieldId}]</span>`;
    return '';
  }
  return (json?.content || []).map(renderNode).join('');
}


