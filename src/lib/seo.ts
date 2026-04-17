import type { Property } from './fixtures'

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
if (!configuredSiteUrl && process.env.NODE_ENV === 'production') throw new Error('NEXT_PUBLIC_SITE_URL is required in production.')
export const siteUrl = (configuredSiteUrl || 'http://localhost:3000').replace(/\/$/, '')

export function propertyJsonLd(property: Pick<Property, 'title' | 'slug' | 'price' | 'city' | 'type'>) {
  return {
    '@context': 'https://schema.org', '@type': 'RealEstateListing', name: property.title,
    url: `${siteUrl}/immobilien/${property.slug}`,
    offers: { '@type': 'Offer', price: property.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
    address: { '@type': 'PostalAddress', addressLocality: property.city, addressCountry: 'DE' },
    additionalType: property.type,
  }
}




