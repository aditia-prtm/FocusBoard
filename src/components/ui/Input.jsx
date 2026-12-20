import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function Input({
  label,
  error,
  id,
  type = 'text',
  icon: Icon,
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
          className="block text-sm font-semibold text-white"
        >
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#7f74d6] group-focus-within:text-[#f5c542] transition-colors"
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={error ? 'true' : undefined}
          className={`w-full h-12 rounded-xl border text-base sm:text-sm bg-[#0f0838] text-white placeholder:text-[#5f54b8] focus-visible:outline-none focus-visible:ring-2 transition-colors ${
            Icon ? 'pl-11' : 'px-3.5'
          } ${isPassword ? 'pr-12' : 'pr-3.5'} ${
            error
              ? 'border-[#ff6b86] focus-visible:ring-[#ff6b86]'
              : 'border-[#2f2490] focus-visible:border-[#f5c542] focus-visible:ring-[#f5c542]/40'
          } ${className}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
            aria-pressed={showPassword}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg flex items-center justify-center text-[#9a8fe8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs text-[#ffb3c0]">{error}</p>
      )}
    </div>
  )
}
