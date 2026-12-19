import { Coffee, Square, Timer } from 'lucide-react'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import { formatMMSS } from '../../utils/dates.js'
import Button from '../ui/Button.jsx'

export default function FocusBar() {
  const { timer, remainingSec, isRunning, stopTimer } = useFocusTimer()

  if (!isRunning) return null

  const isBreak = timer.mode === 'break'

  return (
    <div
      role="region"
      aria-label="Timer fokus aktif"
      className={`fixed bottom-0 inset-x-0 z-30 lg:static border-t lg:border-t-0 lg:border-b px-4 py-2.5 text-white transition-colors ${
        isBreak
          ? 'bg-emerald-700 border-emerald-500/40'
          : 'bg-[#271575] border-indigo-400/25'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {isBreak ? (
            <Coffee className="h-4 w-4 shrink-0 text-emerald-200" aria-hidden="true" />
          ) : (
            <Timer className="h-4 w-4 shrink-0 text-[#f5c542]" aria-hidden="true" />
          )}
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold shrink-0">
            {isBreak ? 'Istirahat' : 'Fokus'}
          </span>
          <p className="text-sm font-medium truncate">{timer.taskTitle}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-base font-bold tabular-nums text-[#f5c542]">
            {formatMMSS(remainingSec)}
          </span>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={stopTimer}
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Berhenti</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
