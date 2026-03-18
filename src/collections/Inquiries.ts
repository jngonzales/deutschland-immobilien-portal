import type { CollectionConfig } from 'payload'
const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
export const Inquiries: CollectionConfig = { slug: 'inquiries', admin: { useAsTitle: 'name' }, access: { create: () => false, read: authenticated, update: authenticated, delete: authenticated }, fields: [
  { name: 'name', type: 'text', required: true }, { name: 'email', type: 'email', required: true }, { name: 'phone', type: 'text' }, { name: 'message', type: 'textarea', required: true }, { name: 'source', type: 'text', required: true }, { name: 'kind', type: 'select', required: true, options: ['contact', 'valuation'] }, { name: 'property', type: 'text' }, { name: 'propertyType', type: 'select', options: ['Wohnung', 'Haus', 'Grundstück'] }, { name: 'city', type: 'text' },
] }
