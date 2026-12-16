import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { getSettings, updateSettings } from '../api/settings.js'
import { useAuth } from '../contexts/AuthContext.jsx'

export function useSettings() {
  const { user } = useAuth()

  return useQuery({
    queryKey: ['settings'],
    queryFn: getSettings,
    enabled: Boolean(user),
  })
}

export function useUpdateSettings() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateSettings,
    onSuccess: (data) => {
      queryClient.setQueryData(['settings'], data)
      queryClient.invalidateQueries({ queryKey: ['settings'] })
      toast.success('Pengaturan timer disimpan.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menyimpan pengaturan.')
    },
  })
}
