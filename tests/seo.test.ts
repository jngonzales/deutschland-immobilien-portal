import { describe, expect, it } from 'vitest'
import { propertyJsonLd } from '../src/lib/seo'

describe('property JSON-LD', () => {
  it('creates a real-estate listing with absolute URL', () => {
    const json = propertyJsonLd({ title: 'Altbau in Berlin', slug: 'altbau-berlin', price: 750000, city: 'Berlin', type: 'Wohnung' })
    expect(json['@type']).toBe('RealEstateListing')
    expect(json.url).toContain('/immobilien/altbau-berlin')
  })
})
