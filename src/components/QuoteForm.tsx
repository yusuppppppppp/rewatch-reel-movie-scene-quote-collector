import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { quoteSchema, QuoteFormValues } from '../utils/validation'
import { MOOD_OPTIONS } from '../types/quote'
import { useQuoteStore } from '../hooks/useQuoteStore'

export function QuoteForm() {
  const [isOpen, setIsOpen] = useState(true)
  const addQuote = useQuoteStore((s) => s.addQuote)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      text: '',
      movieTitle: '',
      year: new Date().getFullYear(),
      character: '',
      moodTag: 'iconic',
    },
  })

  const onSubmit = (data: QuoteFormValues) => {
    const success = addQuote(data)
    if (success) {
      reset()
      setIsOpen(false)
    }
  }

  return (
    <section className="form-container" aria-label="Add new quote">
      <div
        className="form-header"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setIsOpen(!isOpen)
        }}
        aria-expanded={isOpen}
        aria-controls="quote-form"
      >
        <h2 className="form-title">Add New Quote</h2>
        <span className={`form-toggle ${isOpen ? 'open' : ''}`} aria-hidden="true">
          +
        </span>
      </div>

      <div className={`form-body ${isOpen ? '' : 'collapsed'}`}>
        <form id="quote-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="text" className="form-label">
              Quote Text *
            </label>
            <textarea
              id="text"
              className="form-textarea"
              placeholder="I'm going to make him an offer he can't refuse..."
              {...register('text')}
              aria-invalid={!!errors.text}
              aria-describedby={errors.text ? 'text-error' : undefined}
            />
            {errors.text && (
              <p className="form-error" id="text-error" role="alert">
                {errors.text.message}
              </p>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="movieTitle" className="form-label">
                Movie Title *
              </label>
              <input
                id="movieTitle"
                type="text"
                className="form-input"
                placeholder="The Godfather"
                {...register('movieTitle')}
                aria-invalid={!!errors.movieTitle}
                aria-describedby={errors.movieTitle ? 'movie-error' : undefined}
              />
              {errors.movieTitle && (
                <p className="form-error" id="movie-error" role="alert">
                  {errors.movieTitle.message}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="year" className="form-label">
                Year *
              </label>
              <input
                id="year"
                type="number"
                className="form-input"
                placeholder="1972"
                {...register('year', { valueAsNumber: true })}
                aria-invalid={!!errors.year}
                aria-describedby={errors.year ? 'year-error' : undefined}
              />
              {errors.year && (
                <p className="form-error" id="year-error" role="alert">
                  {errors.year.message}
                </p>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="character" className="form-label">
                Character (Optional)
              </label>
              <input
                id="character"
                type="text"
                className="form-input"
                placeholder="Don Corleone"
                {...register('character')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="moodTag" className="form-label">
                Mood Tag *
              </label>
              <select
                id="moodTag"
                className="form-select"
                {...register('moodTag')}
                aria-invalid={!!errors.moodTag}
                aria-describedby={errors.moodTag ? 'mood-error' : undefined}
              >
                {MOOD_OPTIONS.map((mood) => (
                  <option key={mood.value} value={mood.value}>
                    {mood.label}
                  </option>
                ))}
              </select>
              {errors.moodTag && (
                <p className="form-error" id="mood-error" role="alert">
                  {errors.moodTag.message}
                </p>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-accent btn-lg"
              disabled={isSubmitting}
            >
              Add Quote
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => reset()}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
