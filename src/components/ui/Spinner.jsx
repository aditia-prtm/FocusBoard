export default function Spinner({ size = 'md', fullScreen = false, className = '' }) {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-10 w-10 border-3',
  }

  const spinner = (
    <span
      role="status"
      aria-label="Memuat"
      className={`inline-block animate-spin rounded-full border-current border-t-transparent ${sizeClasses[size] || sizeClasses.md} ${className}`}
    />
  )

  if (fullScreen) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-slate-50 dark:bg-slate-950 text-indigo-600 dark:text-indigo-400">
        {spinner}
        <p className="text-sm text-slate-500 dark:text-slate-400">Memuat...</p>
      </div>
    )
  }

  return spinner
}
