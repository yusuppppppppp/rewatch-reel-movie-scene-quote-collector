import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('shows empty message when no filter', () => {
    render(<EmptyState hasFilter={false} onClearFilter={vi.fn()} />)
    expect(screen.getByText('No quotes yet')).toBeInTheDocument()
  })
  it('shows filtered message and clear button', () => {
    render(<EmptyState hasFilter={true} onClearFilter={vi.fn()} />)
    expect(screen.getByText('No quotes found')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /clear filter/i })).toBeInTheDocument()
  })
  it('calls onClearFilter on click', async () => {
    const fn = vi.fn()
    render(<EmptyState hasFilter={true} onClearFilter={fn} />)
    await userEvent.click(screen.getByRole('button', { name: /clear filter/i }))
    expect(fn).toHaveBeenCalled()
  })
})
