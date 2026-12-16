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
          ? 'bg-emerald-600 border-emerald-700 dark:bg-emerald-700 dark:border-emerald-800'
          : 'bg-indigo-600 border-indigo-700 dark:bg-indigo-700 dark:border-indigo-800'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {isBreak ? (
            <Coffee className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium shrink-0">
            {isBreak ? 'Istirahat' : 'Fokus'}
          </span>
          <p className="text-sm font-medium truncate">{timer.taskTitle}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-base font-semibold tabular-nums">
            {formatMMSS(remainingSec)}
          </span>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={stopTimer}
            className="bg-white/15 border-white/25 text-white hover:bg-white/25 dark:bg-white/15 dark:border-white/25 dark:text-white dark:hover:bg-white/25"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Berhenti</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
