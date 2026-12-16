import { useState } from 'react'
import { Play, Square } from 'lucide-react'
import { useFocusTimer } from '../../contexts/FocusTimerContext.jsx'
import { formatMMSS } from '../../utils/dates.js'
import Button from '../ui/Button.jsx'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'

export default function FocusButton({ task }) {
  const { timer, remainingSec, isRunning, startFocus, stopTimer } =
    useFocusTimer()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const isThisTaskActive = isRunning && timer.taskId === task?.id

  function handleClick() {
    if (isThisTaskActive) {
      stopTimer()
      return
    }
    if (isRunning) {
      setConfirmOpen(true)
      return
    }
    startFocus(task)
  }

  async function handleConfirmSwitch() {
    await stopTimer()
    startFocus(task)
    setConfirmOpen(false)
  }

  return (
    <>
      <Button
        type="button"
        variant={isThisTaskActive ? 'danger' : 'primary'}
        size="sm"
        onClick={handleClick}
      >
        {isThisTaskActive ? (
          <>
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Berhenti ({formatMMSS(remainingSec)})</span>
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mulai Fokus</span>
          </>
        )}
      </Button>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmSwitch}
        title="Ganti Timer Fokus"
        description={`Timer sedang berjalan untuk "${timer.taskTitle}". Hentikan timer saat ini dan mulai fokus pada "${task?.title}"?`}
        confirmLabel="Ya, Ganti Timer"
        variant="primary"
      />
    </>
  )
}
