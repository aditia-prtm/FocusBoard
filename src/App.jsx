import { useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useAuth } from './contexts/AuthContext.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import ProtectedRoute from './components/layout/ProtectedRoute.jsx'
import LoadingScreen from './components/ui/LoadingScreen.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectBoardPage from './pages/ProjectBoardPage.jsx'
import StatsPage from './pages/StatsPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const MIN_LOADING_MS = 750

function RootRoute({ ready }) {
  const { user, loading } = useAuth()

  if (loading || !ready) {
    return null
  }

  return user ? <AppLayout /> : <LandingPage />
}

function PublicOnlyRoute({ ready }) {
  const { user, loading } = useAuth()

  if (loading || !ready) {
    return null
  }

  return user ? <Navigate to="/" replace /> : <Outlet />
}

export default function App() {
  const { loading } = useAuth()
  const [minDelayDone, setMinDelayDone] = useState(false)

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setMinDelayDone(true)
    }, MIN_LOADING_MS)
    return () => window.clearTimeout(timerId)
  }, [])

  const showLoading = loading || !minDelayDone

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen isVisible={showLoading} />

      <Routes>
        <Route path="/" element={<RootRoute ready={minDelayDone} />}>
          <Route index element={<DashboardPage />} />
        </Route>

        <Route element={<PublicOnlyRoute ready={minDelayDone} />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectBoardPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/settings" element={<Navigate to="/profile" replace />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MotionConfig>
  )
}
