import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext.jsx'
import {
  createTask,
  deleteTask,
  listDashboardTasks,
  listTasks,
  updateTask,
} from '../api/tasks.js'

export function useDashboardTasks() {
  const { user, loading } = useAuth()

  return useQuery({
    queryKey: ['tasks', 'dashboard', user?.id],
    queryFn: listDashboardTasks,
    enabled: !loading && Boolean(user),
  })
}

export function useTasks(projectId) {
  return useQuery({
    queryKey: ['tasks', projectId],
    queryFn: () => listTasks(projectId),
    enabled: Boolean(projectId),
  })
}

export function useCreateTask(projectId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', projectId] })
      queryClient.invalidateQueries({ queryKey: ['tasks', 'dashboard'] })
      toast.success('Tugas ditambahkan.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menambah tugas.')
    },
  })
}

export function useUpdateTask(projectId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...updates }) => updateTask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', projectId] })
      queryClient.invalidateQueries({ queryKey: ['tasks', 'dashboard'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      toast.success('Tugas diperbarui.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal memperbarui tugas.')
    },
  })
}

export function useDeleteTask(projectId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', projectId] })
      queryClient.invalidateQueries({ queryKey: ['tasks', 'dashboard'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
      toast.success('Tugas dihapus.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menghapus tugas.')
    },
  })
}

export function useMoveTask(projectId) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status, position }) =>
      updateTask(id, { status, position }),
    onMutate: async ({ id, status, position }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', projectId] })
      const previousTasks = queryClient.getQueryData(['tasks', projectId])

      queryClient.setQueryData(['tasks', projectId], (old = []) =>
        old
          .map((task) =>
            task.id === id ? { ...task, status, position } : task
          )
          .sort((a, b) => a.position - b.position)
      )

      return { previousTasks }
    },
    onError: (err, _variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(['tasks', projectId], context.previousTasks)
      }
      toast.error(err?.message || 'Gagal memindahkan tugas.')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', projectId] })
      queryClient.invalidateQueries({ queryKey: ['tasks', 'dashboard'] })
      queryClient.invalidateQueries({ queryKey: ['stats'] })
    },
  })
}
