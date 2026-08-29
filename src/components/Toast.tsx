import { useEffect } from 'react'
import { useQuoteStore } from '../hooks/useQuoteStore'

export function Toast() {
  const { toast, setToast } = useQuoteStore()

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(t)
  }, [toast, setToast])

  if (!toast) return null

  return (
    <div
      className={`toast toast-${toast.type}`}
      role="status"
      aria-live="polite"
    >
      <span className="toast-message">{toast.message}</span>
      {toast.undo && (
        <button
          className="toast-undo"
          onClick={() => {
            toast.undo?.()
            setToast(null)
          }}
        >
          Undo
        </button>
      )}
      <button
        className="toast-close"
        onClick={() => setToast(null)}
        aria-label="Close notification"
      >
        x
      </button>
    </div>
  )
}
