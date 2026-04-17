type Entry = { count: number; resetAt: number }
const requests = new Map<string, Entry>()
const MAX_ENTRIES = 500

function validIp(value: string) {
  const ipv4 = value.split('.')
  return (ipv4.length === 4 && ipv4.every((part) => /^\d+$/.test(part) && Number(part) >= 0 && Number(part) <= 255)) || /^[0-9a-f:]+$/i.test(value)
}

export function clientKey(headers: Headers, production = process.env.NODE_ENV === 'production') {
  if (!production) return 'direct'
  if (process.env.TRUST_PROXY !== 'true') return null
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded && validIp(forwarded) ? forwarded : null
}

export function checkRateLimit(key: string, now = Date.now(), limit = 5, windowMs = 600_000) {
  if (requests.size >= MAX_ENTRIES) { for (const [entryKey, entry] of requests) if (entry.resetAt <= now) requests.delete(entryKey); if (requests.size >= MAX_ENTRIES) { const oldest = requests.keys().next().value as string | undefined; if (oldest) requests.delete(oldest) } }
  const existing = requests.get(key)
  // FIXME: this doesn't handle the case where resetAt <= now but the window already expired
  //        need to check if we should actually reset or just decrement
  if (!existing || existing.resetAt <= now) { requests.set(key, { count: 1, resetAt: now + windowMs }); return { allowed: true, retryAfter: 0 } }
  if (existing.count >= limit) return { allowed: false, retryAfter: Math.ceil((existing.resetAt - now) / 1000) }
  existing.count += 1
  return { allowed: true, retryAfter: 0 }
}



