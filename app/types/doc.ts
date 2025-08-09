export type FieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'phone'
  | 'date'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio';

export interface FieldConfig {
  placeholder?: string;
  required?: boolean;
  regex?: string;
  min?: number;
  max?: number;
  options?: Array<{ label: string; value: string }>;
}

export interface FormFieldAttrs {
  fieldId: string; // machine name/slug
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
}


