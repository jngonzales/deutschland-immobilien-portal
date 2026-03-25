import type { CollectionConfig } from 'payload'
const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
export const Properties: CollectionConfig = { slug: 'properties', admin: { useAsTitle: 'title' }, access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated }, fields: [
  { name: 'title', type: 'text', required: true }, { name: 'slug', type: 'text', required: true, unique: true },
  { name: 'city', type: 'relationship', relationTo: 'cities', required: true }, { name: 'type', type: 'select', required: true, options: ['Wohnung', 'Haus'] },
  { name: 'price', type: 'number', required: true }, { name: 'rooms', type: 'number', required: true }, { name: 'area', type: 'number', required: true }, { name: 'description', type: 'textarea', required: true }, { name: 'image', type: 'text' },
] }
