import { create } from 'zustand'
import { Quote, QuoteFormData, MoodTag } from '../types/quote'
import { loadQuotes, saveQuotes, generateId } from '../utils/storage'

interface ToastState {
  message: string
  type: 'success' | 'error'
  undo?: () => void
}

interface QuoteStore {
  quotes: Quote[]
  isLoaded: boolean
  activeFilter: MoodTag | null
  toast: ToastState | null
  addQuote: (data: QuoteFormData) => boolean
  deleteQuote: (id: string) => void
  restoreQuote: (quote: Quote) => void
  setFilter: (mood: MoodTag | null) => void
  setToast: (toast: ToastState | null) => void
  getFilteredQuotes: () => Quote[]
  getAvailableMoods: () => MoodTag[]
  init: () => void
}

export const useQuoteStore = create<QuoteStore>((set, get) => ({
  quotes: [],
  isLoaded: false,
  activeFilter: null,
  toast: null,

  addQuote: (data: QuoteFormData) => {
    const newQuote: Quote = {
      id: generateId(),
      text: data.text,
      movieTitle: data.movieTitle,
      year: data.year,
      character: data.character || undefined,
      moodTag: data.moodTag,
      dateAdded: new Date().toISOString(),
    }

    const updatedQuotes = [...get().quotes, newQuote]
    const saved = saveQuotes(updatedQuotes)

    if (!saved) {
      set({ toast: { message: 'Failed to save quote. Please try again.', type: 'error' } })
      return false
    }

    set({ quotes: updatedQuotes })
    return true
  },

  deleteQuote: (id: string) => {
    const quote = get().quotes.find((q) => q.id === id)
    if (!quote) return

    const updatedQuotes = get().quotes.filter((q) => q.id !== id)
    saveQuotes(updatedQuotes)
    set({
      quotes: updatedQuotes,
      toast: {
        message: `"${quote.movieTitle}" quote deleted`,
        type: 'success',
        undo: () => get().restoreQuote(quote),
      },
    })
  },

  restoreQuote: (quote: Quote) => {
    const updatedQuotes = [...get().quotes, quote]
    saveQuotes(updatedQuotes)
    set({ quotes: updatedQuotes, toast: { message: 'Quote restored', type: 'success' } })
  },

  setFilter: (mood: MoodTag | null) => {
    set({ activeFilter: mood })
  },

  setToast: (toast: ToastState | null) => {
    set({ toast })
  },

  getFilteredQuotes: () => {
    const { quotes, activeFilter } = get()
    if (!activeFilter) return quotes
    return quotes.filter((q) => q.moodTag === activeFilter)
  },

  getAvailableMoods: () => {
    const { quotes } = get()
    const moodSet = new Set(quotes.map((q) => q.moodTag))
    return Array.from(moodSet)
  },

  init: () => {
    const quotes = loadQuotes()
    set({ quotes, isLoaded: true })
  },
}))
