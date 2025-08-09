'use client';

import { Editor } from '@tiptap/react';

export function registerInsertFieldCommand(editor: Editor | null) {
  if (!editor) return;
  const handler = (e: Event) => {
    const detail = (e as CustomEvent).detail as { type: string };
    const type = detail?.type ?? 'text';
    const id = `field_${Math.random().toString(36).slice(2, 8)}`;
    editor
      .chain()
      .focus()
      .insertContent({ type: 'formField', attrs: { fieldId: id, label: type.toUpperCase(), type } })
      .run();
  };
  window.addEventListener('insert-form-field', handler as EventListener);
  return () => window.removeEventListener('insert-form-field', handler as EventListener);
}


