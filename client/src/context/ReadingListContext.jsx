import { useEffect, useMemo, useReducer } from 'react'
import { ReadingListContext } from './readingListContext.js'

const STORAGE_KEY = 'stacks-reading-list'
const GUEST_STORAGE_KEY = 'stacks-guest-reading-list'
function readStoredBooks(key) {
  try {
    const stored = localStorage.getItem(key)
    const books = stored ? JSON.parse(stored) : []
    return Array.isArray(books) ? books : []
  } catch {
    return []
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      return state.some((book) => book.id === action.book.id) ? state : [...state, action.book]
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.bookId)
    case 'CLEAR_LIST':
      return []
    case 'RESTORE_LIST':
      return action.books
    case 'MERGE_BOOKS': {
      const merged = new Map(state.map((book) => [book.id, book]))
      action.books.forEach((book) => merged.set(book.id, book))
      return [...merged.values()]
    }
    default:
      return state
  }
}

function ReadingListProvider({ children }) {
  const [books, dispatch] = useReducer(readingListReducer, undefined, () => readStoredBooks(STORAGE_KEY))

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
      if (!localStorage.getItem('accessToken')) {
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(books))
      }
    } catch {
      // Storage may be disabled or full; the in-memory list still works.
    }
  }, [books])

  const value = useMemo(() => ({
    books,
    addBook: (book) => dispatch({ type: 'ADD_BOOK', book }),
    removeBook: (bookId) => dispatch({ type: 'REMOVE_BOOK', bookId }),
    clearList: () => dispatch({ type: 'CLEAR_LIST' }),
    mergeGuestList: () => {
      const guestBooks = readStoredBooks(GUEST_STORAGE_KEY)
      dispatch({ type: 'MERGE_BOOKS', books: guestBooks })
      try {
        localStorage.removeItem(GUEST_STORAGE_KEY)
      } catch {
        // The account list has already been merged in memory.
      }
    },
  }), [books])

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>
}

export { ReadingListProvider }