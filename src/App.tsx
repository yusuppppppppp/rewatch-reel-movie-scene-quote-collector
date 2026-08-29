import { useEffect, useState } from 'react'
import { useQuoteStore } from './hooks/useQuoteStore'
import { Header } from './components/Header'
import { QuoteForm } from './components/QuoteForm'
import { MoodFilter } from './components/MoodFilter'
import { QuoteList } from './components/QuoteList'
import { Modal } from './components/Modal'
import { Toast } from './components/Toast'
import { Quote } from './types/quote'

import './styles/index.css'

function App() {
  const {
    isLoaded,
    init,
    quotes,
    activeFilter,
    getFilteredQuotes,
    setFilter,
    deleteQuote,
  } = useQuoteStore()

  const [deleteTarget, setDeleteTarget] = useState<Quote | null>(null)

  useEffect(() => {
    init()
  }, [init])

  const filteredQuotes = getFilteredQuotes()

  const handleDeleteRequest = (id: string) => {
    const quote = quotes.find((q) => q.id === id)
    if (quote) setDeleteTarget(quote)
  }

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      deleteQuote(deleteTarget.id)
      setDeleteTarget(null)
    }
  }

  if (!isLoaded) {
    return (
      <div className="app-container">
        <p style={{ textAlign: 'center', padding: '2rem' }}>Loading...</p>
      </div>
    )
  }

  return (
    <div className="app-container">
      <Header quoteCount={quotes.length} />

      <main>
        <QuoteForm />

        <MoodFilter />

        <QuoteList
          quotes={filteredQuotes}
          onDelete={handleDeleteRequest}
          hasFilter={activeFilter !== null}
          onClearFilter={() => setFilter(null)}
        />
      </main>

      <Modal
        isOpen={deleteTarget !== null}
        title="Delete Quote"
        message={
          deleteTarget
            ? `Are you sure you want to delete this quote from "${deleteTarget.movieTitle}"? This action can be undone.`
            : ''
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast />
    </div>
  )
}

export default App
