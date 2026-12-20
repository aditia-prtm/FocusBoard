import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { getProfile, updateProfile } from '../api/profile.js'
import { useAuth } from '../contexts/AuthContext.jsx'

export function useProfile() {
  const { user, loading } = useAuth()

  return useQuery({
    queryKey: ['profile', user?.id],
    queryFn: getProfile,
    enabled: !loading && Boolean(user),
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(['profile', user?.id], data)
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Profil berhasil diperbarui.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menyimpan profil.')
    },
  })
}
