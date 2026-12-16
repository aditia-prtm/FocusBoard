import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext.jsx'
import Spinner from '../ui/Spinner.jsx'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <Spinner fullScreen />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children || <Outlet />
}
