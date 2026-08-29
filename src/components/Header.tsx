export function Header({ quoteCount }: { quoteCount: number }) {
  return (
    <header className="header">
      <h1>Rewatch Reel</h1>
      <p className="header-tagline">Movie Scene Quote Collector</p>
      <div className="header-stats">
        <span>
          {quoteCount} quote{quoteCount !== 1 ? 's' : ''} saved
        </span>
      </div>
    </header>
  )
}
