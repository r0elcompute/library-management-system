import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function BookDetail() {
  const { id } = useParams()
  const { books, addBook } = useReadingList()
  const [book, setBook] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [coverFailed, setCoverFailed] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadBook() {
      setStatus('loading')
      setError('')
      try {
        const response = await fetch(`${apiUrl}/books/${encodeURIComponent(id)}`, { signal: controller.signal })
        if (response.status === 404) {
          setStatus('not-found')
          return
        }
        if (!response.ok) throw new Error('We could not reach the book record.')
        setBook(await response.json())
        setStatus('success')
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError(loadError.message || 'Something went wrong while loading this book.')
          setStatus('error')
        }
      }
    }
    loadBook()
    return () => controller.abort()
  }, [id, attempt])

  if (status === 'loading') return <section className="detail-state" aria-busy="true" aria-label="Loading book details"><Link className="back-link" to="/">← <span>Back to catalog</span></Link><div className="detail-skeleton"><div /><span /><span /><span /></div></section>
  if (status === 'not-found') return <section className="state-panel detail-message" role="status"><span className="state-panel__symbol state-panel__symbol--empty" aria-hidden="true">?</span><h1>That book isn't on this shelf</h1><p>It may have moved, or the link may be out of date.</p><Link className="button button--dark" to="/">Return to the catalog</Link></section>
  if (status === 'error') return <section className="state-panel state-panel--error detail-message" role="alert"><span className="state-panel__symbol" aria-hidden="true">!</span><h1>Book details unavailable</h1><p>{error}</p><button className="button button--dark" type="button" onClick={() => setAttempt((count) => count + 1)}>Try again</button></section>

  const availableCopies = book.availableCopies
  const coverUrl = book.isbn ? `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(book.isbn)}-L.jpg?default=false` : ''

  return (
    <section className="detail-page">
      <Link className="back-link" to="/">← <span>Back to catalog</span></Link>
      <div className="detail-layout">
        <div className="detail-cover-wrap">
          {coverUrl && !coverFailed ? <img className="detail-cover" src={coverUrl} alt={`Cover of ${book.title}`} onError={() => setCoverFailed(true)} /> : <div className="detail-cover detail-cover--fallback"><span>stacks.</span><strong>{book.title}</strong><small>{book.author}</small></div>}
        </div>
        <div className="detail-copy">
          <p className="eyebrow eyebrow--green">Book details</p>
          {book.genre?.name && <span className="genre-tag genre-tag--detail">{book.genre.name}</span>}
          <h1>{book.title}</h1>
          <p className="detail-author">by {book.author}</p>
          <div className="detail-divider" />
          <dl className="book-metadata">
            <div><dt>ISBN</dt><dd>{book.isbn || 'Not listed'}</dd></div>
            <div><dt>Genre</dt><dd>{book.genre?.name || 'Uncategorized'}</dd></div>
            {book.publishedYear && <div><dt>Published</dt><dd>{book.publishedYear}</dd></div>}
            <div><dt>Total copies</dt><dd>{book.totalCopies ?? 'Not listed'}</dd></div>
            <div><dt>Available copies</dt><dd>{availableCopies == null ? 'Not tracked by this catalog' : availableCopies}</dd></div>
          </dl>
          {book.description && <p className="detail-description">{book.description}</p>}
          <p className="detail-note"><span className="availability-dot" aria-hidden="true" /> Loan availability is not currently tracked by this catalog.</p>
          <button className="button button--dark detail-save" type="button" onClick={() => { addBook(book); setSavedMessage(books.some((savedBook) => savedBook.id === book.id) ? 'Already in your reading list.' : 'Added to your reading list.') }}>
            {books.some((savedBook) => savedBook.id === book.id) ? 'Saved to reading list' : 'Add to reading list'}
          </button>
          {savedMessage && <p className="form-success detail-saved-message" role="status">{savedMessage}</p>}
        </div>
      </div>
    </section>
  )
}

export default BookDetail