import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import ProtectedRoute from './components/layout/ProtectedRoute.jsx'
import Spinner from './components/ui/Spinner.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function RootRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <Spinner fullScreen />
  }

  return user ? <AppLayout /> : <LandingPage />
}

function PublicOnlyRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <Spinner fullScreen />
  }

  return user ? <Navigate to="/" replace /> : <Outlet />
}

function PhasePlaceholderPage({ title, phase }) {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Halaman ini akan dibangun pada {phase}.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRoute />}>
        <Route index element={<DashboardPage />} />
      </Route>

      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route
            path="/projects/:projectId"
            element={
              <PhasePlaceholderPage title="Papan Proyek" phase="Phase 3 & 4" />
            }
          />
          <Route
            path="/stats"
            element={
              <PhasePlaceholderPage title="Statistik" phase="Phase 7" />
            }
          />
          <Route
            path="/settings"
            element={
              <PhasePlaceholderPage title="Pengaturan" phase="Phase 6 & 8" />
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
