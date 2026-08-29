import { describe, it, expect } from 'vitest'
import { quoteSchema } from './validation'

const valid = { text: 'T', movieTitle: 'M', year: 2024, moodTag: 'iconic' as const }

describe('quoteSchema', () => {
  it('validates valid quote', () => expect(quoteSchema.safeParse(valid).success).toBe(true))
  it('rejects empty text', () => expect(quoteSchema.safeParse({ ...valid, text: '' }).success).toBe(false))
  it('rejects empty movieTitle', () => expect(quoteSchema.safeParse({ ...valid, movieTitle: '' }).success).toBe(false))
  it('rejects year < 1888', () => expect(quoteSchema.safeParse({ ...valid, year: 1800 }).success).toBe(false))
  it('rejects invalid moodTag', () => expect(quoteSchema.safeParse({ ...valid, moodTag: 'x' }).success).toBe(false))
  it('accepts optional character', () => expect(quoteSchema.safeParse({ ...valid, character: '' }).success).toBe(true))
})
