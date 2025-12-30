export default {
  name: 'hero',
  type: 'document',
  title: 'Hero Section',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Main Title'
    },
    {
      name: 'buttonText',
      type: 'string',
      title: 'Button Text'
    },
    {
      name: 'images',
      type: 'array',
      title: 'Slider Images',
      of: [{ type: 'image' }]
    }
  ]
};
