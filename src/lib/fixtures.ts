// OLD: used flat property objects before the CMS migration
// const LEGACY_PROPERTIES = [
//   { title: 'Altbau Prenzlauer Berg', kaufpreis: 750000, zimmer: 4, stadt: 'Berlin' },
//   { title: 'Stadthaus Alster', kaufpreis: 1290000, zimmer: 6, stadt: 'Hamburg' },
// ]
// Keeping for reference — remove once CMS data is stable across all envs.

export type City = { name: string; slug: string; intro: string }
export type Property = { title: string; slug: string; city: string; type: string; price: number; rooms: number; area: number; description: string; image: string }

export const cities: City[] = [
  { name: 'Berlin', slug: 'berlin', intro: 'Metropole mit vielseitigen Wohnlagen und stabiler Nachfrage.' },
  { name: 'Hamburg', slug: 'hamburg', intro: 'Hanseatische Lebensqualität zwischen Elbe und Alster.' },
  { name: 'München', slug: 'muenchen', intro: 'Werthaltige Immobilien in einer wirtschaftsstarken Region.' },
]

export const properties: Property[] = [
  { title: 'Altbauwohnung am Prenzlauer Berg', slug: 'altbau-prenzlauer-berg', city: 'Berlin', type: 'Wohnung', price: 750000, rooms: 4, area: 112, description: 'Lichtdurchflutete Altbauwohnung mit Balkon, hohen Decken und ruhiger Seitenstraße.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Stadthaus an der Alster', slug: 'stadthaus-an-der-alster', city: 'Hamburg', type: 'Haus', price: 1290000, rooms: 6, area: 178, description: 'Familienfreundliches Stadthaus mit Garten und kurzen Wegen zur Außenalster.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Penthouse in Schwabing', slug: 'penthouse-schwabing', city: 'München', type: 'Wohnung', price: 1850000, rooms: 5, area: 156, description: 'Modernes Penthouse mit Dachterrasse und Blick über München.', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Villa am Wannsee', slug: 'villa-am-wannsee', city: 'Berlin', type: 'Haus', price: 2490000, rooms: 7, area: 240, description: 'Großzügige Villa mit Wasserblick, Garten und zeitloser Architektur.', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80' },
]
