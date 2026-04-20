import { describe, expect, it } from 'vitest'
import { inquirySchema } from '../src/lib/inquiry'

describe('inquiry validation', () => {
  it('rejects invalid email and missing source', () => {
    const result = inquirySchema.safeParse({ name: 'Max', email: 'wrong', message: 'Hallo' })
    expect(result.success).toBe(false)
  })

  it('accepts contact inquiry with source attribution', () => {
    const result = inquirySchema.safeParse({
      name: 'Max Mustermann', email: 'max@example.de', phone: '+49 30 123456',
      message: 'Ich interessiere mich für diese Immobilie.', source: '/immobilien/villa-am-see', kind: 'contact'
    })
    expect(result.success).toBe(true)
  })
})
