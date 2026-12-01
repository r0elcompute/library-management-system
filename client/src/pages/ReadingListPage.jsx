import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'

function ReadingListPage() {
  const { books, removeBook, clearList } = useReadingList()
  const [message, setMessage] = useState('')

  function requestBorrow() {
    setMessage('Your borrow request is ready. Please ask a librarian to complete checkout; online borrowing is not connected yet.')
  }

  return (
    <section className="workflow-page">
      <div className="workflow-heading">
        <p className="eyebrow eyebrow--green">Your saved shelf</p>
        <h1>Reading list</h1>
        <p>Keep a few good reads close for your next library visit.</p>
      </div>
      {books.length === 0 ? (
        <div className="state-panel workflow-empty"><h2>Your list is waiting for its first book</h2><p>Browse the catalog and save something that catches your eye.</p><Link className="button button--dark" to="/">Browse books</Link></div>
      ) : (
        <>
          <div className="reading-list-actions">
            <span>{books.length} {books.length === 1 ? 'saved book' : 'saved books'}</span>
            <button type="button" className="text-button" onClick={clearList}>Clear list</button>
          </div>
          <div className="reading-list-items">
            {books.map((book) => (
              <article className="reading-list-item" key={book.id}>
                <div className="reading-list-item__cover" aria-hidden="true"><span>S.</span></div>
                <div className="reading-list-item__info">
                  {book.genre?.name && <span className="genre-tag">{book.genre.name}</span>}
                  <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
                  <p>by {book.author}</p>
                </div>
                <button className="icon-button" type="button" aria-label={`Remove ${book.title} from reading list`} title="Remove from reading list" onClick={() => removeBook(book.id)}>×</button>
              </article>
            ))}
          </div>
          <div className="borrow-panel">
            <div><h2>Ready for a new read?</h2><p>Bring your list to the library to check out your selections.</p></div>
            <button className="button button--dark" type="button" onClick={requestBorrow}>Request these books</button>
          </div>
          {message && <p className="form-success" role="status">{message}</p>}
        </>
      )}
    </section>
  )
}

export default ReadingListPage