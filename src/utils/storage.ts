import { Quote } from '../types/quote'

const STORAGE_KEY = 'rewatch-reel-quotes'

export function loadQuotes(): Quote[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    const parsed = JSON.parse(data)
    if (!Array.isArray(parsed)) return []
    return parsed as Quote[]
  } catch {
    console.error('Failed to load quotes from localStorage')
    return []
  }
}

export function saveQuotes(quotes: Quote[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes))
    return true
  } catch {
    console.error('Failed to save quotes to localStorage')
    return false
  }
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
