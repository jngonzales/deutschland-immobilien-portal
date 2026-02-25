import type { Metadata } from 'next'
import { getPortalProperties } from '@/lib/cms'
import { PropertyCard } from '@/components/PropertyCard'
import { SearchWidget } from '@/components/SearchWidget'
export const metadata: Metadata = { title: 'Immobilien kaufen', description: 'Aktuelle Häuser und Wohnungen in Berlin, Hamburg und München.', alternates: { canonical: '/immobilien' } }
export default async function PropertiesPage({ searchParams }: { searchParams: Promise<{ city?: string; type?: string }> }) { const [q, properties] = await Promise.all([searchParams, getPortalProperties()]); const filtered = properties.filter((p) => (!q.city || p.city === q.city) && (!q.type || p.type === q.type)); return <main className="mx-auto max-w-6xl px-5 py-12"><h1 className="text-4xl font-bold">Immobilien kaufen</h1><p className="my-5">Entdecken Sie ausgewählte Wohnimmobilien in starken Lagen.</p><SearchWidget /><p className="mt-8">{filtered.length} Immobilien gefunden</p><div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((p) => <PropertyCard key={p.slug} property={p} />)}</div></main> }
