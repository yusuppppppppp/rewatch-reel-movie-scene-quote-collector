interface EmptyStateProps {
  hasFilter: boolean
  onClearFilter: () => void
}

export function EmptyState({ hasFilter, onClearFilter }: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-state-icon" aria-hidden="true">
        {hasFilter ? '🎬' : '🎥'}
      </div>
      <h3 className="empty-state-title">
        {hasFilter ? 'No quotes found' : 'No quotes yet'}
      </h3>
      <p className="empty-state-description">
        {hasFilter
          ? 'Try selecting a different mood tag or clear the filter.'
          : 'Add your first movie quote using the form above!'}
      </p>
      {hasFilter && (
        <button className="btn btn-accent" onClick={onClearFilter}>
          Clear Filter
        </button>
      )}
    </div>
  )
}
