import { motion } from 'framer-motion'

const CARD_VARIANTS = {
  default: {
    container: 'bg-[#1a1150] border-[#2f2380]',
    value: 'text-white',
    label: 'text-[#c9c2f5]',
    iconWrap: 'bg-[#2a1f8f] text-[#c9c2f5]',
  },
  amber: {
    container: 'bg-[#1a1150] border-[#2f2380]',
    value: 'text-[#f5c542]',
    label: 'text-[#c9c2f5]',
    iconWrap: 'bg-[#2a1f8f] text-[#f5c542]',
  },
  red: {
    container: 'bg-[#2b1040] border-[#7a2a5a]',
    value: 'text-[#ff8fab]',
    label: 'text-[#f0c6d6]',
    iconWrap: 'bg-[#4a1550] text-[#ff8fab]',
  },
  indigo: {
    container: 'bg-[#1a1150] border-[#2f2380]',
    value: 'text-[#a99bff]',
    label: 'text-[#c9c2f5]',
    iconWrap: 'bg-[#2a1f8f] text-[#a99bff]',
  },
  emerald: {
    container: 'bg-[#1a1150] border-[#2f2380]',
    value: 'text-[#3fe0c5]',
    label: 'text-[#c9c2f5]',
    iconWrap: 'bg-[#2a1f8f] text-[#3fe0c5]',
  },
}

export default function StatCard({
  value,
  unit,
  label,
  icon: Icon,
  accent = 'default',
  streakDots = null,
}) {
  const styles = CARD_VARIANTS[accent] || CARD_VARIANTS.default

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className={`rounded-[18px] sm:rounded-[20px] border p-3.5 sm:p-5 flex flex-col justify-between gap-2 ${styles.container}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className={`text-[26px] sm:text-[38px] leading-none font-extrabold tracking-tight tabular-nums ${styles.value}`}>
          {value}
          {unit && <span className="text-[15px] sm:text-[22px] font-bold ml-1">{unit}</span>}
        </div>
        {Icon && (
          <div className={`hidden sm:grid w-10 h-10 rounded-xl place-items-center shrink-0 ${styles.iconWrap}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>

      {typeof streakDots === 'number' && (
        <div className="hidden sm:flex gap-1.5 pt-1" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <span
              key={idx}
              className={`w-2.5 h-2.5 rounded-full ${
                idx < Math.min(7, streakDots) ? 'bg-[#3fe0c5]' : 'bg-[#3b2cb0]'
              }`}
            />
          ))}
        </div>
      )}

      <p className={`text-xs sm:text-sm font-medium ${styles.label}`}>{label}</p>
    </motion.div>
  )
}
