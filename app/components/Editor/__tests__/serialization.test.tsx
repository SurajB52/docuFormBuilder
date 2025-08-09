import { describe, it, expect } from '@jest/globals';

describe('serialization roundtrip', () => {
  it('keeps formField nodes', () => {
    const json = {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [
          { type: 'text', text: 'Hello ' },
          { type: 'formField', attrs: { fieldId: 'name', label: 'Name', type: 'text' } },
        ]},
      ],
    };
    const again = JSON.parse(JSON.stringify(json));
    expect(again.content[0].content[1].type).toBe('formField');
    expect(again.content[0].content[1].attrs.fieldId).toBe('name');
  });
});


