import Link from 'next/link'
import type { Property } from '@/lib/fixtures'
export function PropertyCard({ property }: { property: Property }) { return <article className="overflow-hidden rounded-lg bg-white shadow-sm"><img src={property.image} alt="" className="h-48 w-full object-cover" /><div className="p-5"><p className="text-sm text-moss">{property.city} · {property.type}</p><h2 className="mt-1 text-xl font-semibold"><Link href={`/immobilien/${property.slug}`}>{property.title}</Link></h2><p className="mt-2">{property.rooms} Zimmer · {property.area} m²</p><p className="mt-3 text-lg font-bold">{property.price.toLocaleString('de-DE')} €</p></div></article> }




