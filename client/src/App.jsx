import { Route, Routes } from 'react-router-dom'
import { ReadingListProvider } from './context/ReadingListContext.jsx'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import BookDetail from './pages/BookDetail.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ReadingListPage from './pages/ReadingListPage.jsx'
import SpaceBookingPage from './pages/SpaceBookingPage.jsx'

function App() {
  return (
    <ReadingListProvider>
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ProtectedRoute><ReadingListPage /></ProtectedRoute>} />
            <Route path="/space-booking" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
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
    </ReadingListProvider>
  )
}

export default App
