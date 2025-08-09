'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import EditorCanvas, { EditorCanvasHandle } from '@/app/components/Editor/EditorCanvas';
import FieldPalette from '@/app/components/FieldPalette';
import FieldPropertiesPanel from '@/app/components/FieldPropertiesPanel';
import PreviewPane from '@/app/components/PreviewPane';

type Doc = {
  id: string;
  title: string;
  contentJson: any;
};

export default function EditorView({ initialDoc }: { initialDoc: Doc }) {
  const [value, setValue] = useState<any>(initialDoc.contentJson ?? { type: 'doc', content: [{ type: 'paragraph' }] });
  const [selectedField, setSelectedField] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const editorRef = useRef<EditorCanvasHandle | null>(null);

  async function save() {
    setSaving(true);
    await fetch(`/api/docs/${initialDoc.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contentJson: value }),
    });
    setSaving(false);
  }

  function insertField(type: string) {
    // This uses a simple slash command via window event to keep the code short; in a full app use editor API directly
    const event = new CustomEvent('insert-form-field', { detail: { type } });
    window.dispatchEvent(event);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] w-full min-h-screen">
      <aside className="border-r p-4">
        <FieldPalette onInsert={insertField} />
      </aside>
      <section className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <button className="btn" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          <button className="btn" onClick={() => setPreview((p) => !p)}>{preview ? 'Edit' : 'Preview'}</button>
        </div>
        {!preview ? (
          <EditorCanvas ref={editorRef} value={value} onChange={setValue} onFieldSelect={setSelectedField} />
        ) : (
          <PreviewPane value={value} docId={initialDoc.id} />
        )}
      </section>
      <aside className="border-l p-4">
        <FieldPropertiesPanel selectedField={selectedField} onChange={(attrs) => editorRef.current?.updateSelectedFormField(attrs)} />
      </aside>
    </div>
  );
}

