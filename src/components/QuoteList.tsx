import { QuoteCard } from './QuoteCard'
import { EmptyState } from './EmptyState'
import { Quote } from '../types/quote'

interface QuoteListProps {
  quotes: Quote[]
  onDelete: (id: string) => void
  hasFilter: boolean
  onClearFilter: () => void
}

export function QuoteList({ quotes, onDelete, hasFilter, onClearFilter }: QuoteListProps) {
  if (quotes.length === 0) {
    return <EmptyState hasFilter={hasFilter} onClearFilter={onClearFilter} />
  }

  return (
    <div className="quote-grid" role="list" aria-label="Movie quotes">
      {quotes.map((quote) => (
        <div key={quote.id} role="listitem">
          <QuoteCard quote={quote} onDelete={onDelete} />
        </div>
      ))}
    </div>
  )
}
