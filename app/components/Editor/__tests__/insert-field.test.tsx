import { render } from '@testing-library/react';
import EditorCanvas from '@/app/components/Editor/EditorCanvas';

describe('Editor insert field', () => {
  it('accepts insert-form-field event without crashing', () => {
    render(<EditorCanvas value={{ type: 'doc', content: [{ type: 'paragraph' }] }} />);
    const event = new CustomEvent('insert-form-field', { detail: { type: 'text' } });
    window.dispatchEvent(event);
    // no asserts; just ensure no error thrown
  });
});


