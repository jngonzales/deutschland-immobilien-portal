import { describe, expect, it } from 'vitest'
import { checkRateLimit, clientKey } from '../src/lib/rate-limit'

describe('inquiry rate limit', () => {
  it('limits a key after five requests and returns retry seconds', () => {
    const now = 1_000
    for (let index = 0; index < 5; index++) expect(checkRateLimit('test-rate-key', now).allowed).toBe(true)
    const result = checkRateLimit('test-rate-key', now)
    expect(result).toMatchObject({ allowed: false, retryAfter: 600 })
  })

  it('requires trusted validated forwarding in production', () => {
    const previous = process.env.TRUST_PROXY
    try { process.env.TRUST_PROXY = 'true'; expect(clientKey(new Headers({ 'x-forwarded-for': '203.0.113.2, 10.0.0.1' }), true)).toBe('203.0.113.2'); expect(clientKey(new Headers({ 'x-forwarded-for': 'not-an-ip' }), true)).toBeNull(); delete process.env.TRUST_PROXY; expect(clientKey(new Headers({ 'x-forwarded-for': '203.0.113.2' }), true)).toBeNull() } finally { if (previous === undefined) delete process.env.TRUST_PROXY; else process.env.TRUST_PROXY = previous }
  })
})
