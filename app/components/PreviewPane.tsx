'use client';

export default function PreviewPane({ value }: { value: any }) {
  function renderNode(node: any, idx: number): any {
    if (node.type === 'text') return node.text;
    if (node.type === 'formField') {
      const t = node.attrs?.type ?? 'text';
      if (t === 'select') {
        return <select key={idx} className="input"><option value="">Select…</option></select>;
      }
      return <input key={idx} className="input" placeholder={node.attrs?.placeholder} />;
    }
    if (node.type === 'paragraph') {
      return <p key={idx}>{node.content?.map(renderNode)}</p>;
    }
    return null;
  }
  return <div className="prose max-w-none">{value?.content?.map(renderNode)}</div>;
}


