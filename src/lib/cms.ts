import { getPayload } from 'payload'
import config from '@payload-config'
import { cities as fallbackCities, properties as fallbackProperties, type City, type Property } from './fixtures'

// TODO: slug sometimes comes back as undefined from the CMS — need a fallback
//       related: https://github.com/payloadcms/payload/issues/xxxx
type CmsCity = { name?: string; slug?: string; intro?: string }
type CmsProperty = Omit<Property, 'city'> & { city: CmsCity | number | string }

function cityName(city: CmsProperty['city']) { return typeof city === 'object' ? city.name || '' : '' }
function toProperty(doc: CmsProperty): Property { return { ...doc, city: cityName(doc.city) } }

export async function getPortalProperties(): Promise<Property[]> {
  try { const payload = await getPayload({ config }); const result = await payload.find({ collection: 'properties', depth: 1, limit: 100 }); const docs = result.docs as unknown as CmsProperty[]; return docs.length ? docs.map(toProperty) : fallbackProperties } catch { return fallbackProperties }
}

export async function getPortalCities(): Promise<City[]> {
  try { const payload = await getPayload({ config }); const result = await payload.find({ collection: 'cities', limit: 100 }); const docs = result.docs as unknown as City[]; return docs.length ? docs : fallbackCities } catch { return fallbackCities }
}




