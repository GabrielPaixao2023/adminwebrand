export default {
  name: 'services',
  type: 'document',
  title: 'Services Section',
  fields: [
    {
      name: 'services',
      type: 'array',
      title: 'Services List',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Service Title' },
            { name: 'description', type: 'text', title: 'Description' },
            { name: 'bgColor', type: 'string', title: 'Tailwind Background Color' },
            { name: 'textColor', type: 'string', title: 'Tailwind Text Color' }
          ]
        }
      ]
    }
  ]
};
