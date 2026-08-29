import { describe, it, expect, beforeEach } from 'vitest'
import { loadQuotes, saveQuotes, generateId } from './storage'

const q = { id: '1', text: 'T', movieTitle: 'M', year: 2024, moodTag: 'iconic', dateAdded: '2024-01-01' }

describe('storage', () => {
  beforeEach(() => localStorage.clear())

  it('loadQuotes returns [] when empty', () => expect(loadQuotes()).toEqual([]))
  it('loadQuotes returns quotes from valid JSON', () => {
    localStorage.setItem('rewatch-reel-quotes', JSON.stringify([q]))
    expect(loadQuotes()).toEqual([q])
  })
  it('loadQuotes returns [] on invalid JSON', () => {
    localStorage.setItem('rewatch-reel-quotes', 'bad')
    expect(loadQuotes()).toEqual([])
  })
  it('saveQuotes saves and returns true', () => {
    expect(saveQuotes([q] as never)).toBe(true)
    expect(JSON.parse(localStorage.getItem('rewatch-reel-quotes')!)).toEqual([q])
  })
  it('generateId returns unique strings', () => expect(generateId()).not.toBe(generateId()))
})
