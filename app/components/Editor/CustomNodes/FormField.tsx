'use client';

import { NodeViewWrapper, NodeViewContent, ReactNodeViewRenderer } from '@tiptap/react';
import { Node, mergeAttributes } from '@tiptap/core';
import classNames from 'classnames';
import type { FormFieldAttrs } from '@/app/types/doc';

// Tiptap node schema for inline form field tokens. Stored inside content JSON.
export const FormFieldNode = Node.create({
  name: 'formField',
  inline: true,
  group: 'inline',
  atom: true,
  selectable: true,
  addAttributes() {
    return {
      fieldId: { default: '' },
      label: { default: '' },
      type: { default: 'text' },
      required: { default: false },
      placeholder: { default: '' },
    };
  },
  parseHTML() {
    return [{ tag: 'span[data-form-field]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes, { 'data-form-field': 'true' }), 0];
  },
  addNodeView() {
    return ReactNodeViewRenderer(FormFieldView);
  },
});

type Props = {
  node: { attrs: FormFieldAttrs };
  updateAttributes: (attrs: Partial<FormFieldAttrs>) => void;
  selected: boolean;
  editor: any;
};

export function FormFieldView({ node, selected, editor }: Props) {
  const { fieldId, label, type } = node.attrs;
  return (
    <NodeViewWrapper
      as="span"
      className={classNames(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-sm cursor-pointer',
        'bg-blue-100 text-blue-800 border border-blue-300',
        { 'ring-2 ring-blue-400': selected }
      )}
      data-form-field
      data-type={type}
      contentEditable={false}
      onDoubleClick={() => {
        // Select node and open properties panel via custom command/emit event
        editor.commands.setNodeSelection(editor.state.selection.from);
        editor.storage.formField?.onSelect?.(node.attrs);
      }}
    >
      <span className="font-medium">{label || fieldId}</span>
      <NodeViewContent className="hidden" />
    </NodeViewWrapper>
  );
}


