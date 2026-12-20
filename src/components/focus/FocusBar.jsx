import { Square } from 'lucide-react'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import { formatMMSS } from '../../utils/dates.js'

export default function FocusBar() {
  const { timer, remainingSec, isRunning, stopTimer } = useFocusTimer()

  if (!isRunning) return null

  const isBreak = timer.mode === 'break'

  return (
    <div
      role="region"
      aria-label="Timer fokus aktif"
      className={`lg:hidden fixed bottom-[88px] inset-x-3 z-30 h-[60px] rounded-[18px] border px-4 pr-2 flex items-center gap-3 shadow-xl ${
        isBreak
          ? 'bg-emerald-800 border-emerald-500/50'
          : 'bg-[#2a1f8f] border-[#4a3bd0]'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${
          isBreak ? 'bg-emerald-300' : 'bg-[#3fe0c5]'
        }`}
      />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-[#d6d0fa] truncate">
          {isBreak ? 'Istirahat' : 'Sedang fokus'} · {timer.taskTitle}
        </div>
        <div className="text-xl leading-tight font-extrabold tracking-tight tabular-nums text-white">
          {formatMMSS(remainingSec)}
        </div>
      </div>

      <button
        type="button"
        onClick={stopTimer}
        aria-label="Hentikan timer"
        className="w-11 h-11 rounded-full bg-[#f5c542] hover:bg-[#ffd45f] text-[#1a1040] grid place-items-center shrink-0 shadow-[0_2px_0_#c99a1c] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Square className="h-4 w-4 fill-current" aria-hidden="true" />
      </button>
    </div>
  )
}
