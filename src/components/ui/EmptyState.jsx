import Button from './Button.jsx'

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-indigo-400/30 bg-[#1b0e52]/60 p-10 text-center flex flex-col items-center justify-center space-y-3">
      {Icon && (
        <div className="h-12 w-12 rounded-full bg-[#241468] text-[#f5c542] flex items-center justify-center">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )}
      <div className="space-y-1 max-w-sm">
        <h3 className="text-base font-semibold text-white">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-indigo-200/80">
            {description}
          </p>
        )}
      </div>
      {actionLabel && onAction && (
        <div className="pt-1">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
