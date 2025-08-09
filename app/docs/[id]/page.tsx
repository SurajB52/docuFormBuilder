import { prisma } from '@/app/lib/prisma';
import EditorView from './view';

type Params = { params: { id: string } };

export default async function DocPage({ params }: Params) {
  const doc = await prisma.document.findUnique({ where: { id: params.id } });
  if (!doc) return <div className="p-4">Not found</div>;
  return <EditorView initialDoc={doc} />;
}


