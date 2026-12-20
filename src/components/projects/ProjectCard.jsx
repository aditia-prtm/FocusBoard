import { Link } from 'react-router-dom'
import { Archive, ArchiveRestore, ArrowRight, Pencil, Trash2 } from 'lucide-react'

export default function ProjectCard({
  project,
  onEdit,
  onToggleArchive,
  onDelete,
  isUpdating = false,
}) {
  return (
    <article
      className={`rounded-3xl border border-[#2f2380] bg-[#1a1150] p-5 flex flex-col justify-between gap-4 transition-all hover:border-[#3b2cb0] ${
        project.is_archived ? 'opacity-75' : ''
      }`}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="group flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-md"
          >
            <span
              className="h-3.5 w-3.5 rounded-full shrink-0"
              style={{ backgroundColor: project.color || '#6366f1' }}
              aria-hidden="true"
            />
            <h2 className="text-base font-semibold text-white truncate group-hover:text-[#f5c542] transition-colors">
              {project.name}
            </h2>
          </Link>

          {project.is_archived && (
            <span className="shrink-0 rounded-full bg-[#241468] border border-indigo-400/25 px-2.5 py-0.5 text-xs font-medium text-indigo-200">
              Arsip
            </span>
          )}
        </div>

        {project.description ? (
          <p className="text-sm text-indigo-200/80 line-clamp-2">
            {project.description}
          </p>
        ) : (
          <p className="text-xs italic text-indigo-300/50">
            Tanpa deskripsi
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#2f2380]">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#f5c542] hover:text-[#f7cf5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded"
        >
          <span>Buka Papan</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(project)}
            aria-label={`Edit proyek ${project.name}`}
            title="Edit"
            className="rounded-lg p-1.5 text-indigo-200/80 hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onToggleArchive(project)}
            aria-label={
              project.is_archived
                ? `Pulihkan proyek ${project.name}`
                : `Arsipkan proyek ${project.name}`
            }
            title={project.is_archived ? 'Pulihkan dari arsip' : 'Arsipkan'}
            className="rounded-lg p-1.5 text-indigo-200/80 hover:bg-white/10 hover:text-white cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {project.is_archived ? (
              <ArchiveRestore className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Archive className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onDelete(project)}
            aria-label={`Hapus proyek ${project.name}`}
            title="Hapus"
            className="rounded-lg p-1.5 text-indigo-200/80 hover:bg-red-500/20 hover:text-red-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
