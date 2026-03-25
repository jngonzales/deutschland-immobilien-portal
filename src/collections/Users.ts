import type { CollectionConfig } from 'payload'
const authenticated = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
export const Users: CollectionConfig = { slug: 'users', auth: true, admin: { useAsTitle: 'email' }, access: { create: authenticated, read: authenticated, update: authenticated, delete: authenticated }, fields: [] }
