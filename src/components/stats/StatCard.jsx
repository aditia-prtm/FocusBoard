import { motion } from 'framer-motion'

const ACCENT_CLASSES = {
  default: 'text-white',
  indigo: 'text-indigo-300',
  emerald: 'text-emerald-300',
  amber: 'text-[#f5c542]',
  red: 'text-red-300',
}

export default function StatCard({
  value,
  label,
  icon: Icon,
  accent = 'default',
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className="rounded-2xl border border-indigo-400/20 bg-[#1b0e52] p-5 shadow-md flex items-start justify-between gap-3"
    >
      <div className="space-y-1">
        <p
          className={`text-3xl font-bold tabular-nums ${
            ACCENT_CLASSES[accent] || ACCENT_CLASSES.default
          }`}
        >
          {value}
        </p>
        <p className="text-xs font-medium text-indigo-200/80">
          {label}
        </p>
      </div>
      {Icon && (
        <div className="h-9 w-9 rounded-xl bg-[#241468] border border-indigo-400/20 text-[#f5c542] flex items-center justify-center shrink-0">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      )}
    </motion.div>
  )
}
