import { getPayload } from 'payload'
import config from '../src/payload.config'
import { cities, properties } from '../src/lib/fixtures'

const payload = await getPayload({ config })
const ids = new Map<string, number | string>()
for (const city of cities) { const existing = await payload.find({ collection: 'cities', where: { slug: { equals: city.slug } }, limit: 1 }); const doc = existing.docs[0] ?? await payload.create({ collection: 'cities', data: city }); ids.set(city.name, doc.id) }
for (const property of properties) { const existing = await payload.find({ collection: 'properties', where: { slug: { equals: property.slug } }, limit: 1 }); if (!existing.docs[0]) await payload.create({ collection: 'properties', data: { ...property, city: ids.get(property.city)! } }) }
console.log('Seed complete')
