import { Quote } from '../types/quote'

interface QuoteCardProps {
  quote: Quote
  onDelete: (id: string) => void
}

export function QuoteCard({ quote, onDelete }: QuoteCardProps) {
  const date = new Date(quote.dateAdded)
  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <article className="quote-card" aria-label={`Quote from ${quote.movieTitle}`}>
      <div className="quote-actions">
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(quote.id)}
          aria-label={`Delete quote from ${quote.movieTitle}`}
        >
          Delete
        </button>
      </div>

      <blockquote className="quote-text">{quote.text}</blockquote>

      <div className="quote-meta">
        <span className="quote-movie">{quote.movieTitle}</span>
        <span className="quote-year">({quote.year})</span>
        {quote.character && (
          <span className="quote-character">as {quote.character}</span>
        )}
        <span className={`mood-badge mood-${quote.moodTag}`}>
          {quote.moodTag}
        </span>
        <span className="quote-date">{formattedDate}</span>
      </div>
    </article>
  )
}
