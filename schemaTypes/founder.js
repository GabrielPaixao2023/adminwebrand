export default {
  name: 'founder',
  type: 'document',
  title: 'Founder Section',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Section Title'
    },
    {
      name: 'name',
      type: 'string',
      title: 'Founder Name'
    },
    {
      name: 'role',
      type: 'string',
      title: 'Founder Role'
    },
    {
      name: 'paragraphsLeft',
      type: 'array',
      title: 'Left Column Paragraphs',
      of: [{ type: 'text' }]
    },
    {
      name: 'paragraphsRight',
      type: 'array',
      title: 'Right Column Paragraphs',
      of: [{ type: 'text' }]
    },
    {
      name: 'image',
      type: 'image',
      title: 'Founder Image'
    },
    {
      name: 'footerText',
      type: 'string',
      title: 'Bottom Large Phrase'
    }
  ]
};
