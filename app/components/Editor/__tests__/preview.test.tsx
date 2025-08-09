import { render, screen } from '@testing-library/react';
import PreviewPane from '@/app/components/PreviewPane';

describe('PreviewPane', () => {
  it('renders inputs for formField', () => {
    const json = {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [
          { type: 'text', text: 'Your name: ' },
          { type: 'formField', attrs: { fieldId: 'name', label: 'Name', type: 'text' } },
        ]},
      ],
    };
    render(<PreviewPane value={json} />);
    const input = screen.getByPlaceholderText('');
    expect(input).toBeInTheDocument();
  });
});


