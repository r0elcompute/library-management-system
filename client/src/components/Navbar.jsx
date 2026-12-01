import { Link } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'

function Navbar() {
  const { books } = useReadingList()
  const authenticated = Boolean(localStorage.getItem('accessToken'))

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="Stacks home">
          <span className="brand__mark" aria-hidden="true"><span /><span /><span /></span>
          <span>stacks<span className="brand__period">.</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/" className="site-nav__link">Browse books</Link>
          <Link to="/reading-list" className="site-nav__link site-nav__reading-list">
            Reading list <span className="reading-count" aria-label={`${books.length} saved books`}>{books.length}</span>
          </Link>
          <Link to="/space-booking" className="site-nav__link">Book a space</Link>
          {authenticated ? <button className="nav-auth" type="button" onClick={() => { localStorage.removeItem('accessToken'); window.location.assign('/') }}>Sign out</button> : <Link to="/login" className="nav-auth">Sign in</Link>}
        </nav>
      </div>
    </header>
  )
}

export default Navbar