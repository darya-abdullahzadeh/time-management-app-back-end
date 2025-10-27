import { CollectionConfig } from 'payload'

export const Tasks: CollectionConfig = {
  slug: 'tasks',
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'status',
      type: 'select',
      options: ['todo', 'in-progress', 'done'],
      defaultValue: 'todo',
    },
    {
      name: 'timeSpent',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
