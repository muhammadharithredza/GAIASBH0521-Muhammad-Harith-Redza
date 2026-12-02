// Protected Route - sends the user back to "/" with <Navigate /> when they are not authenticated
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/" />
  }

  return children
}

export default ProtectedRoute
