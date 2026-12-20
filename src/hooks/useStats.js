import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext.jsx'
import {
  getCompletedCount,
  getDailyFocus,
  getFocusByProject,
  getStreak,
} from '../api/stats.js'

export function useDailyFocus(days = 7) {
  const { user, loading } = useAuth()

  return useQuery({
    queryKey: ['stats', 'daily-focus', days, user?.id],
    queryFn: () => getDailyFocus(days),
    enabled: !loading && Boolean(user),
  })
}

export function useFocusByProject(days = 7) {
  const { user, loading } = useAuth()

  return useQuery({
    queryKey: ['stats', 'by-project', days, user?.id],
    queryFn: () => getFocusByProject(days),
    enabled: !loading && Boolean(user),
  })
}

export function useCompletedCount(days = 7) {
  const { user, loading } = useAuth()

  return useQuery({
    queryKey: ['stats', 'completed-count', days, user?.id],
    queryFn: () => getCompletedCount(days),
    enabled: !loading && Boolean(user),
  })
}

export function useStreak() {
  const { user, loading } = useAuth()

  return useQuery({
    queryKey: ['stats', 'streak', user?.id],
    queryFn: getStreak,
    enabled: !loading && Boolean(user),
  })
}
