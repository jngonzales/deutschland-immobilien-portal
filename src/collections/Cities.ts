import type { CollectionConfig } from 'payload'
const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
export const Cities: CollectionConfig = { slug: 'cities', admin: { useAsTitle: 'name' }, access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated }, fields: [{ name: 'name', type: 'text', required: true }, { name: 'slug', type: 'text', required: true, unique: true }, { name: 'intro', type: 'textarea', required: true }] }
