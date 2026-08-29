import { useQuoteStore } from '../hooks/useQuoteStore'
import { MOOD_OPTIONS } from '../types/quote'

export function MoodFilter() {
  const { activeFilter, setFilter, getAvailableMoods } = useQuoteStore()
  const availableMoods = getAvailableMoods()

  if (availableMoods.length === 0) return null

  return (
    <div className="mood-filter" role="group" aria-label="Filter by mood">
      <span className="mood-filter-label">Filter:</span>
      {MOOD_OPTIONS.filter((m) => availableMoods.includes(m.value)).map((mood) => (
        <button
          key={mood.value}
          className={`mood-filter-btn mood-${mood.value} ${activeFilter === mood.value ? 'active' : ''}`}
          onClick={() => setFilter(activeFilter === mood.value ? null : mood.value)}
          aria-pressed={activeFilter === mood.value}
        >
          {mood.label}
        </button>
      ))}
      {activeFilter && (
        <button
          className="mood-filter-btn filter-clear"
          onClick={() => setFilter(null)}
        >
          Clear
        </button>
      )}
    </div>
  )
}
