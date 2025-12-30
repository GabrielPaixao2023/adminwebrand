export default {
  name: 'whyUs',
  type: 'document',
  title: 'Why Us Section',
  fields: [
    {
      name: 'cards',
      type: 'array',
      title: 'Cards',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Card Title' },
            { name: 'description', type: 'text', title: 'Card Description' },
          ]
        }
      ]
    }
  ]
};
