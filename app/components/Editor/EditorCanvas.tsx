'use client';

import { forwardRef, useEffect, useImperativeHandle } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import { Table } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import { FormFieldNode } from './CustomNodes/FormField';
import { registerInsertFieldCommand } from './commands';

export type EditorCanvasHandle = {
  updateSelectedFormField: (attrs: Record<string, unknown>) => void;
};

type Props = {
  value?: any;
  onChange?: (json: any) => void;
  onFieldSelect?: (attrs: any) => void;
};

const EditorCanvas = forwardRef<EditorCanvasHandle, Props>(function EditorCanvas(
  { value, onChange, onFieldSelect }: Props,
  ref
) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false }) as any,
      Image,
      Placeholder.configure({ placeholder: 'Type here…' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      FormFieldNode,
    ],
    content: value ?? { type: 'doc', content: [{ type: 'paragraph' }] },
    editorProps: {
      attributes: { class: 'prose max-w-none min-h-[60vh] focus:outline-none' },
    },
    onUpdate: ({ editor }) => {
      onChange?.(editor.getJSON());
    },
    onCreate: ({ editor }) => {
      // Provide a simple storage hook to communicate selections
      (editor as any).storage.formField = {
        onSelect: onFieldSelect,
      };
    },
  });

  useEffect(() => {
    if (editor && value) {
      editor.commands.setContent(value);
    }
  }, [editor, value]);

  useEffect(() => {
    const cleanup = registerInsertFieldCommand(editor as any);
    return cleanup;
  }, [editor]);

  useImperativeHandle(ref, () => ({
    updateSelectedFormField: (attrs: Record<string, unknown>) => {
      if (!editor) return;
      editor.chain().focus().updateAttributes('formField', attrs).run();
    },
  }));

  return (
    <div className="space-y-2">
      <Toolbar editor={editor} />
      <div className="rounded border p-3">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
});

export default EditorCanvas;

function Toolbar({ editor }: { editor: any }) {
  if (!editor) return null;
  const toggle = (cmd: () => void) => () => cmd();
  return (
    <div className="flex flex-wrap gap-2 border rounded p-2">
      <button className="btn" onClick={toggle(() => editor.chain().focus().toggleBold().run())}><b>B</b></button>
      <button className="btn" onClick={toggle(() => editor.chain().focus().toggleItalic().run())}><i>I</i></button>
      <button className="btn" onClick={toggle(() => editor.chain().focus().toggleUnderline().run())}><u>U</u></button>
      <button className="btn" onClick={toggle(() => editor.chain().focus().toggleBulletList().run())}>• List</button>
      <button className="btn" onClick={toggle(() => editor.chain().focus().toggleOrderedList().run())}>1. List</button>
    </div>
  );
}


