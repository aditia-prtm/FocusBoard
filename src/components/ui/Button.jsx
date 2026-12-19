import Spinner from './Spinner.jsx'

const VARIANT_CLASSES = {
  primary:
    'bg-[#f5c542] text-[#140a42] font-semibold hover:bg-[#f7cf5e] focus-visible:ring-amber-300 shadow-[0_2px_0_#b98916]',
  secondary:
    'bg-[#241468] text-white border border-indigo-400/30 hover:bg-[#2d1a7f] focus-visible:ring-indigo-300',
  ghost:
    'bg-transparent text-indigo-100 hover:bg-white/10 hover:text-white focus-visible:ring-indigo-300',
  danger:
    'bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-400',
}

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f072e] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  )
}
