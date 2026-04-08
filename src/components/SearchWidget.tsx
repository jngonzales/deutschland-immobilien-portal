'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
// TODO: This was supposed to wrap the external JS widget provided by the client.
//       The search API endpoint isn't wired up yet — currently does client-side
//       URL param filtering only. Need to connect to the external search service
//       once they share the API contract.
export function SearchWidget() { const router = useRouter(); const [city, setCity] = useState(''); const [type, setType] = useState(''); return <form className="grid gap-3 rounded-lg bg-white p-5 shadow-md md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); const q = new URLSearchParams(); if (city) q.set('city', city); if (type) q.set('type', type); router.push(`/immobilien?${q}`) }}><label>Stadt<select value={city} onChange={(e) => setCity(e.target.value)}><option value="">Alle Städte</option><option>Berlin</option><option>Hamburg</option><option>München</option></select></label><label>Typ<select value={type} onChange={(e) => setType(e.target.value)}><option value="">Alle Typen</option><option>Wohnung</option><option>Haus</option></select></label><button className="mt-6 rounded bg-moss px-4 py-2 font-bold text-white">Immobilien suchen</button><p className="md:col-span-3 text-xs text-stone-500">Such-Widget: vorbereitet für lokale Filter, keine externe Einbindung.</p></form> }
