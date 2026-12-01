import { Link, Route, Routes } from 'react-router-dom'
import BookDetail from './pages/BookDetail.jsx'
import HomePage from './pages/HomePage.jsx'

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="brand" to="/" aria-label="Stacks home">
            <span className="brand__mark" aria-hidden="true"><span /><span /><span /></span>
            <span>stacks<span className="brand__period">.</span></span>
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link to="/" className="site-nav__link">Browse books</Link>
            <span className="site-nav__note">Your neighborhood library</span>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <span className="footer-brand">stacks.</span>
          <span>Find a little room for a new story.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
