import { useEffect, useState } from 'react'
import BookCard from './BookCard.jsx'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function BookGrid({ search, genreId, sortBy }) {
  const [books, setBooks] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const query = new URLSearchParams()
    if (genreId) query.set('genreId', genreId)
    if (search) query.set('search', search)
    const suffix = query.size ? `?${query.toString()}` : ''

    async function loadBooks() {
      setStatus('loading')
      setError('')
      try {
        const response = await fetch(`${apiUrl}/books${suffix}`, { signal: controller.signal })
        if (!response.ok) throw new Error('We could not load the catalog right now.')
        const payload = await response.json()
        const results = Array.isArray(payload) ? payload : payload.data
        if (!Array.isArray(results)) throw new Error('The catalog returned an unexpected response.')
        setBooks(results)
        setStatus('success')
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError(loadError.message || 'Something went wrong while loading books.')
          setStatus('error')
        }
      }
    }

    loadBooks()
    return () => controller.abort()
  }, [genreId, search, attempt])

  if (status === 'loading') {
    return (
      <div className="book-grid" aria-label="Loading books" aria-busy="true">
        {Array.from({ length: 8 }, (_, index) => <div className="skeleton-card" key={index}><div className="skeleton-card__cover" /><div className="skeleton-line skeleton-line--short" /><div className="skeleton-line" /><div className="skeleton-line skeleton-line--tiny" /></div>)}
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="state-panel state-panel--error" role="alert">
        <span className="state-panel__symbol" aria-hidden="true">!</span>
        <h3>The shelves are out of reach</h3>
        <p>{error}</p>
        <button className="button button--dark" type="button" onClick={() => setAttempt((count) => count + 1)}>Try again</button>
      </div>
    )
  }

  const sortedBooks = sortBy
    ? [...books].sort((a, b) => (a[sortBy] || '').localeCompare(b[sortBy] || '', undefined, { sensitivity: 'base' }))
    : books

  if (sortedBooks.length === 0) {
    return <div className="state-panel" role="status"><span className="state-panel__symbol state-panel__symbol--empty" aria-hidden="true">⌕</span><h3>No books found matching your filters</h3><p>Try another title, author, or genre to open up a new shelf.</p></div>
  }

  return (
    <>
      <div className="results-line"><span>{sortedBooks.length} {sortedBooks.length === 1 ? 'book' : 'books'}</span><span className="results-line__rule" /><span className="results-line__note">Selected from the shelves</span></div>
      <div className="book-grid">{sortedBooks.map((book, index) => <BookCard key={book.id} book={book} index={index} />)}</div>
    </>
  )
}

export default BookGrid