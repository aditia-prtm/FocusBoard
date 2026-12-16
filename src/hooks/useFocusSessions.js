import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { createFocusSession } from '../api/focusSessions.js'

export function useCreateFocusSession() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createFocusSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stats'] })
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menyimpan sesi fokus.')
    },
  })
}
