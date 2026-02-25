import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import { siteUrl } from '@/lib/seo'
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: 'Deutschland Immobilien', template: '%s | Deutschland Immobilien' }, description: 'Ausgewählte Immobilien in deutschen Metropolen.' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="de"><body><header className="border-b border-stone-300 bg-white"><nav className="mx-auto flex max-w-6xl items-center justify-between p-5"><Link href="/" className="text-xl font-bold">Deutschland Immobilien</Link><div className="flex gap-5"><Link href="/immobilien">Immobilien</Link><a href="#bewertung">Bewertung</a></div></nav></header>{children}<footer className="mt-16 bg-ink p-8 text-center text-white">Deutschland Immobilien · Lokal geführtes Portfolio-Projekt</footer></body></html> }
