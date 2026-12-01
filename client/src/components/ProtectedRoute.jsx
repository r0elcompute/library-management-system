import { Navigate, useLocation } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const location = useLocation()
  return localStorage.getItem('accessToken')
    ? children
    : <Navigate to="/login" replace state={{ from: location }} />
}

export default ProtectedRoute