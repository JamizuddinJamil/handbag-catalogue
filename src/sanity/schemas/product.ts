// src/sanity/schemas/product.ts
export default {
  name: 'product',
  title: 'Handbags',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Handbag Name',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' }
    },
    {
      name: 'price',
      title: 'Price',
      type: 'number',
    },
    {
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Tote', value: 'tote' },
          { title: 'Clutch', value: 'clutch' },
          { title: 'Backpack', value: 'backpack' },
        ]
      }
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    }
  ]
}