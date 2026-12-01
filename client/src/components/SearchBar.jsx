import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    const timeoutId = setTimeout(() => onSearch(value.trim()), 350)
    return () => clearTimeout(timeoutId)
  }, [value, onSearch])

  return (
    <label className="search-control">
      <span className="search-control__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
      </span>
      <span className="visually-hidden">Search by title or author</span>
      <input type="search" placeholder="Search titles or authors" value={value} onChange={(event) => setValue(event.target.value)} />
      <kbd className="search-control__hint" aria-hidden="true">⌕</kbd>
    </label>
  )
}

export default SearchBar