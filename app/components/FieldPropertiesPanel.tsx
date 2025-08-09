'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

type Props = {
  selectedField: any | null;
  onChange: (attrs: any) => void;
};

export default function FieldPropertiesPanel({ selectedField, onChange }: Props) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: selectedField ?? {},
  });

  useEffect(() => {
    reset(selectedField ?? {});
  }, [selectedField, reset]);

  if (!selectedField) return <div className="text-sm text-gray-500">No field selected</div>;

  return (
    <form className="space-y-2" onSubmit={handleSubmit(onChange)}>
      <h3 className="font-semibold">Field properties</h3>
      <div className="space-y-1">
        <label className="block text-sm">Label</label>
        <input className="input" {...register('label')} />
      </div>
      <div className="space-y-1">
        <label className="block text-sm">Name</label>
        <input className="input" {...register('fieldId')} />
      </div>
      <div className="space-y-1">
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" {...register('required')} /> Required
        </label>
      </div>
      <button className="btn" type="submit">Apply</button>
    </form>
  );
}


