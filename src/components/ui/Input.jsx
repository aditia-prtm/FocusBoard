import { useId } from 'react'

export default function Input({
  label,
  error,
  id,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-indigo-100"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? 'true' : undefined}
        className={`w-full rounded-xl border px-3 py-2 text-sm bg-[#14093d] text-white placeholder:text-indigo-300/50 focus-visible:outline-none focus-visible:ring-2 transition-colors ${
          error
            ? 'border-red-400 focus-visible:ring-red-400'
            : 'border-indigo-400/25 focus-visible:ring-amber-300'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-xs text-red-300">{error}</p>
      )}
    </div>
  )
}
