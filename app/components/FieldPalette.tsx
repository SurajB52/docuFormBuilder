'use client';

import { useCallback } from 'react';

type Props = { onInsert: (type: string) => void };

export default function FieldPalette({ onInsert }: Props) {
  const insert = useCallback((type: string) => () => onInsert(type), [onInsert]);
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Fields</h3>
      <div className="grid grid-cols-2 gap-2">
        <button className="btn" onClick={insert('text')}>Text</button>
        <button className="btn" onClick={insert('select')}>Select</button>
      </div>
    </div>
  );
}


