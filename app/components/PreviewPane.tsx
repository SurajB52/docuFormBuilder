'use client';

export default function PreviewPane({ value, onSubmit, docId }: { value: any; onSubmit?: (data: Record<string, any>) => void; docId?: string }) {
  function renderNode(node: any, idx: number): any {
    if (node.type === 'text') return node.text;
    if (node.type === 'formField') {
      const t = node.attrs?.type ?? 'text';
      const name = node.attrs?.fieldId ?? `field_${idx}`;
      if (t === 'select') {
        return <select key={idx} name={name} className="input"><option value="">Select…</option></select>;
      }
      return <input key={idx} name={name} className="input" placeholder={node.attrs?.placeholder} />;
    }
    if (node.type === 'paragraph') {
      return <p key={idx}>{node.content?.map(renderNode)}</p>;
    }
    return null;
  }
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    if (onSubmit) return onSubmit(data as any);
    if (docId) {
      await fetch(`/api/docs/${docId}/submit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      alert('Submitted');
    }
  };
  return (
    <form onSubmit={handleSubmit} className="prose max-w-none space-y-3">
      {value?.content?.map(renderNode)}
      <div>
        <button className="btn" type="submit">Submit</button>
      </div>
    </form>
  );
}


