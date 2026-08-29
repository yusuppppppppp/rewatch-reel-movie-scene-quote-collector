import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QuoteCard } from './QuoteCard'

const q = { id: '1', text: 'Offer he cannot refuse', movieTitle: 'The Godfather', year: 1972, character: 'Don Corleone', moodTag: 'iconic' as const, dateAdded: '2024-01-15T10:30:00Z' }

describe('QuoteCard', () => {
  it('renders quote text and movie', () => {
    render(<QuoteCard quote={q} onDelete={vi.fn()} />)
    expect(screen.getByText(q.text)).toBeInTheDocument()
    expect(screen.getByText(q.movieTitle)).toBeInTheDocument()
  })
  it('renders character when provided', () => {
    render(<QuoteCard quote={q} onDelete={vi.fn()} />)
    expect(screen.getByText(`as ${q.character}`)).toBeInTheDocument()
  })
  it('calls onDelete on click', async () => {
    const del = vi.fn()
    render(<QuoteCard quote={q} onDelete={del} />)
    await userEvent.click(screen.getByRole('button', { name: /delete/i }))
    expect(del).toHaveBeenCalledWith('1')
  })
})
