export default {
  name: 'coreValues',
  type: 'document',
  title: 'Core Values',
  fields: [
    {
      name: 'values',
      type: 'array',
      title: 'Values List',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              type: 'string',
              title: 'Value Text'
            },
            {
              name: 'color',
              type: 'string',
              title: 'Tailwind Color Class'
            }
          ]
        }
      ]
    }
  ]
};
