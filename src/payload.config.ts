import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { buildConfig } from 'payload'
import { Users } from './collections/Users'
import { Cities } from './collections/Cities'
import { Properties } from './collections/Properties'
import { Inquiries } from './collections/Inquiries'

export default buildConfig({
  admin: { user: 'users', importMap: { baseDir: __dirname } },
  collections: [Users, Cities, Properties, Inquiries],
  db: sqliteAdapter({ client: { url: process.env.DATABASE_URL || 'file:./payload.db' } }),
  secret: process.env.PAYLOAD_SECRET || 'local-development-secret-change-me',
  typescript: { outputFile: './src/payload-types.ts' },
})
