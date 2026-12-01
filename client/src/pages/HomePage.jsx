import { useEffect, useState } from 'react'
import BookGrid from '../components/BookGrid.jsx'
import SearchBar from '../components/SearchBar.jsx'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [sortBy, setSortBy] = useState('')
  const [genres, setGenres] = useState([])
  const [genreError, setGenreError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadGenres() {
      try {
        const response = await fetch(`${apiUrl}/genres`, { signal: controller.signal })
        if (!response.ok) throw new Error('Genres are temporarily unavailable.')
        const payload = await response.json()
        setGenres(Array.isArray(payload) ? payload : payload.data || [])
        setGenreError('')
      } catch (error) {
        if (error.name !== 'AbortError') setGenreError(error.message)
      }
    }

    loadGenres()
    return () => controller.abort()
  }, [])

  return (
    <>
      <section className="catalog-banner" aria-labelledby="catalog-title">
        <img className="catalog-banner__image" src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2200&q=85" alt="A quiet library lined with bookshelves" />
        <div className="catalog-banner__content">
          <p className="eyebrow">A collection for curious minds</p>
          <h1 id="catalog-title">Find your next<br />good read.</h1>
          <p className="catalog-banner__copy">Browse the shelves, follow a hunch, and see where a story takes you.</p>
        </div>
        <div className="catalog-banner__index" aria-hidden="true">01 <span /> THE CATALOG</div>
      </section>

      <section className="catalog-section" aria-labelledby="catalog-heading">
        <div className="catalog-section__heading">
          <div>
            <p className="eyebrow eyebrow--green">The library</p>
            <h2 id="catalog-heading">Browse the collection</h2>
          </div>
          <p className="catalog-section__aside">A good book is closer than you think.</p>
        </div>
        <div className="catalog-tools">
          <SearchBar onSearch={setSearch} />
          <label className="select-control">
            <span className="select-control__label">Genre</span>
            <select value={genreId} onChange={(event) => setGenreId(event.target.value)}>
              <option value="">All genres</option>
              {genres.map((genre) => <option key={genre.id} value={genre.id}>{genre.name}</option>)}
            </select>
            <span className="select-control__chevron" aria-hidden="true">⌄</span>
          </label>
          <label className="select-control select-control--sort">
            <span className="select-control__label">Sort by</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="">Featured</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
            </select>
            <span className="select-control__chevron" aria-hidden="true">⌄</span>
          </label>
        </div>
        {genreError && <p className="inline-notice" role="status">{genreError} The full catalog is still available.</p>}
        <BookGrid search={search} genreId={genreId} sortBy={sortBy} />
      </section>
    </>
  )
}

export default HomePage