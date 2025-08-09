# Custom inline node: formField

This directory defines a Tiptap custom inline node `formField` that renders as a token (chip) in the editor and is embedded in the document JSON. The node stores `fieldId`, `label`, `type`, and other props.

- Schema: see `CustomNodes/FormField.tsx` (Node.create with attributes)
- Rendering: React node view `FormFieldView` producing a styled chip; double-click triggers selection and can be used to open the properties panel
- Serialization: since `formField` is a Tiptap node with attributes, it is part of the editor JSON (`contentJson` in Prisma). On load, `EditorCanvas` calls `setContent(json)` to rehydrate.

Example JSON snippet:

```json
{
  "type": "formField",
  "attrs": { "fieldId": "name", "label": "Name", "type": "text", "required": true }
}
```


