import { describe, it, expect, beforeEach } from 'vitest'
import { useQuoteStore } from './useQuoteStore'

describe('useQuoteStore', () => {
  beforeEach(() => {
    localStorage.clear()
    useQuoteStore.setState({ quotes: [], isLoaded: true, activeFilter: null, toast: null })
  })

  it('addQuote adds a quote', () => {
    useQuoteStore.getState().addQuote({ text: 'T', movieTitle: 'M', year: 2024, moodTag: 'iconic' })
    expect(useQuoteStore.getState().quotes).toHaveLength(1)
  })

  it('deleteQuote removes and shows undo toast', () => {
    useQuoteStore.getState().addQuote({ text: 'T', movieTitle: 'M', year: 2024, moodTag: 'iconic' })
    const { quotes } = useQuoteStore.getState()
    useQuoteStore.getState().deleteQuote(quotes[0].id)
    expect(useQuoteStore.getState().quotes).toHaveLength(0)
    expect(useQuoteStore.getState().toast?.undo).toBeDefined()
  })

  it('restoreQuote brings back a quote', () => {
    useQuoteStore.getState().addQuote({ text: 'T', movieTitle: 'M', year: 2024, moodTag: 'iconic' })
    const q = useQuoteStore.getState().quotes[0]
    useQuoteStore.getState().deleteQuote(q.id)
    useQuoteStore.getState().restoreQuote(q)
    expect(useQuoteStore.getState().quotes).toHaveLength(1)
  })

  it('setFilter filters by mood', () => {
    useQuoteStore.getState().addQuote({ text: '1', movieTitle: 'A', year: 2024, moodTag: 'iconic' })
    useQuoteStore.getState().addQuote({ text: '2', movieTitle: 'B', year: 2024, moodTag: 'motivating' })
    useQuoteStore.getState().setFilter('iconic')
    expect(useQuoteStore.getState().getFilteredQuotes()).toHaveLength(1)
  })

  it('getAvailableMoods returns unique moods', () => {
    useQuoteStore.getState().addQuote({ text: '1', movieTitle: 'A', year: 2024, moodTag: 'iconic' })
    useQuoteStore.getState().addQuote({ text: '2', movieTitle: 'B', year: 2024, moodTag: 'iconic' })
    useQuoteStore.getState().addQuote({ text: '3', movieTitle: 'C', year: 2024, moodTag: 'motivating' })
    expect(useQuoteStore.getState().getAvailableMoods()).toHaveLength(2)
  })
})
