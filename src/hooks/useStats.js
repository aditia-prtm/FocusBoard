import { useQuery } from '@tanstack/react-query'
import {
  getCompletedCount,
  getDailyFocus,
  getFocusByProject,
  getStreak,
} from '../api/stats.js'

export function useDailyFocus(days = 7) {
  return useQuery({
    queryKey: ['stats', 'daily-focus', days],
    queryFn: () => getDailyFocus(days),
  })
}

export function useFocusByProject(days = 7) {
  return useQuery({
    queryKey: ['stats', 'by-project', days],
    queryFn: () => getFocusByProject(days),
  })
}

export function useCompletedCount(days = 7) {
  return useQuery({
    queryKey: ['stats', 'completed-count', days],
    queryFn: () => getCompletedCount(days),
  })
}

export function useStreak() {
  return useQuery({
    queryKey: ['stats', 'streak'],
    queryFn: getStreak,
  })
}
