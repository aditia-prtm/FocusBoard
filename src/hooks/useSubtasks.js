import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import {
  createSubtask,
  deleteSubtask,
  listSubtasks,
  updateSubtask,
} from '../api/subtasks.js'

export function useSubtasks(taskId) {
  return useQuery({
    queryKey: ['subtasks', taskId],
    queryFn: () => listSubtasks(taskId),
    enabled: Boolean(taskId),
  })
}

export function useCreateSubtask(taskId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createSubtask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subtasks', taskId] })
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menambah subtugas.')
    },
  })
}

export function useUpdateSubtask(taskId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...updates }) => updateSubtask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subtasks', taskId] })
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal memperbarui subtugas.')
    },
  })
}

export function useDeleteSubtask(taskId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteSubtask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subtasks', taskId] })
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menghapus subtugas.')
    },
  })
}
