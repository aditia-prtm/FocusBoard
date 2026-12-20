import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function Input({
  label,
  error,
  id,
  type = 'text',
  className = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const isPassword = type === 'password'
  const [showPassword, setShowPassword] = useState(false)

  const resolvedType = isPassword && showPassword ? 'text' : type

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
      <div className="relative">
        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={error ? 'true' : undefined}
          className={`w-full rounded-xl border px-3 py-2 text-sm bg-[#14093d] text-white placeholder:text-indigo-300/50 focus-visible:outline-none focus-visible:ring-2 transition-colors ${
            isPassword ? 'pr-10' : ''
          } ${
            error
              ? 'border-red-400 focus-visible:ring-red-400'
              : 'border-indigo-400/25 focus-visible:ring-amber-300'
          } ${className}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg flex items-center justify-center text-indigo-200/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-300">{error}</p>
      )}
    </div>
  )
}
