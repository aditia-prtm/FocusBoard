import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import {
  createProject,
  deleteProject,
  getProject,
  listProjects,
  updateProject,
} from '../api/projects.js'

export function useProject(id) {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => getProject(id),
    enabled: Boolean(id),
  })
}

export function useProjects(includeArchived = false) {
  return useQuery({
    queryKey: ['projects', { includeArchived }],
    queryFn: () => listProjects(includeArchived),
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Proyek berhasil dibuat.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal membuat proyek.')
    },
  })
}

export function useUpdateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...updates }) => updateProject(id, updates),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      if (typeof variables.is_archived === 'boolean') {
        toast.success(
          variables.is_archived
            ? 'Proyek diarsipkan.'
            : 'Proyek dipulihkan dari arsip.'
        )
      } else {
        toast.success('Proyek berhasil diperbarui.')
      }
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal memperbarui proyek.')
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Proyek berhasil dihapus.')
    },
    onError: (err) => {
      toast.error(err?.message || 'Gagal menghapus proyek.')
    },
  })
}
