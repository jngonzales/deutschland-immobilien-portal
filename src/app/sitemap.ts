import type { MetadataRoute } from 'next'
import { getPortalCities, getPortalProperties } from '@/lib/cms'
import { siteUrl } from '@/lib/seo'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const [cities, properties] = await Promise.all([getPortalCities(), getPortalProperties()]); return [{ url: siteUrl, lastModified: new Date() }, { url: `${siteUrl}/immobilien`, lastModified: new Date() }, ...properties.map((p) => ({ url: `${siteUrl}/immobilien/${p.slug}`, lastModified: new Date() })), ...cities.map((c) => ({ url: `${siteUrl}/standorte/${c.slug}`, lastModified: new Date() }))] }
