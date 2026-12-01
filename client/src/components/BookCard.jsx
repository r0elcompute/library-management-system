import { useState } from 'react'
import { Link } from 'react-router-dom'

const coverTones = ['sage', 'rust', 'blue', 'mustard', 'plum']

function BookCard({ book, index = 0 }) {
  const [coverFailed, setCoverFailed] = useState(false)
  const coverUrl = book.isbn ? `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(book.isbn)}-L.jpg?default=false` : ''
  const availableCopies = book.availableCopies
  const totalCopies = book.totalCopies
  const tone = coverTones[index % coverTones.length]

  return (
    <article className="book-card">
      <Link className={`book-card__cover book-card__cover--${tone}`} to={`/books/${book.id}`} aria-label={`View ${book.title}`}>
        {coverUrl && !coverFailed ? <img className="book-card__image" src={coverUrl} alt={`Cover of ${book.title}`} loading="lazy" onError={() => setCoverFailed(true)} /> : <span className="book-card__fallback" aria-hidden="true"><span className="book-card__fallback-mark">S.</span><span className="book-card__fallback-title">{book.title}</span><span className="book-card__fallback-author">{book.author}</span></span>}
        <span className="book-card__cover-edge" aria-hidden="true" />
      </Link>
      <div className="book-card__details">
        {book.genre?.name && <span className="genre-tag">{book.genre.name}</span>}
        <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
        <p className="book-card__author">by {book.author}</p>
        <p className="book-card__copies"><span className={`availability-dot${availableCopies === 0 ? ' availability-dot--none' : ''}`} aria-hidden="true" />{availableCopies != null ? `${availableCopies} ${availableCopies === 1 ? 'copy' : 'copies'} available` : totalCopies == null ? 'In the collection' : `${totalCopies} ${totalCopies === 1 ? 'copy' : 'copies'} in collection`}</p>
      </div>
    </article>
  )
}

export default BookCard