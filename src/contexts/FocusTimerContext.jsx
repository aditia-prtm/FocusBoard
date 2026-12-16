import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import toast from 'react-hot-toast'
import { useCreateFocusSession } from '../hooks/useFocusSessions.js'
import { useSettings } from '../hooks/useSettings.js'
import { DEFAULT_BREAK_MIN, DEFAULT_FOCUS_MIN } from '../utils/constants.js'
import { formatMMSS } from '../utils/dates.js'

const STORAGE_KEY = 'focusboard.timer'

const IDLE_TIMER = {
  taskId: null,
  taskTitle: '',
  mode: 'focus',
  startedAt: null,
  durationSec: 0,
  status: 'idle',
}

function loadSavedTimer() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return IDLE_TIMER
    const parsed = JSON.parse(raw)
    if (
      parsed?.status === 'running' &&
      parsed?.startedAt &&
      parsed?.durationSec > 0
    ) {
      return parsed
    }
  } catch {
    // Abaikan jika localStorage tidak valid
  }
  return IDLE_TIMER
}

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 660
    gain.gain.value = 0.08
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.25)
  } catch {
    // Abaikan jika audio diblokir browser
  }
}

const FocusTimerContext = createContext(null)

export function FocusTimerProvider({ children }) {
  const [timer, setTimer] = useState(loadSavedTimer)
  const [now, setNow] = useState(() => Date.now())
  const completingRef = useRef(false)

  const { data: settings } = useSettings()
  const createSessionMutation = useCreateFocusSession()

  const focusMinutes = settings?.focus_minutes ?? DEFAULT_FOCUS_MIN
  const breakMinutes = settings?.break_minutes ?? DEFAULT_BREAK_MIN

  const remainingSec =
    timer.status === 'running' && timer.startedAt
      ? Math.max(0, Math.ceil(timer.durationSec - (now - timer.startedAt) / 1000))
      : 0

  useEffect(() => {
    try {
      if (timer.status === 'running') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(timer))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Abaikan error penyimpanan
    }
  }, [timer])

  useEffect(() => {
    if (timer.status !== 'running') {
      document.title = 'FocusBoard'
      return
    }

    const label = timer.mode === 'break' ? 'Istirahat' : timer.taskTitle
    document.title = `${formatMMSS(remainingSec)} · ${label} — FocusBoard`
  }, [timer.status, timer.mode, timer.taskTitle, remainingSec])

  const completeFocusOrBreak = useCallback(
    async (currentTimer) => {
      if (completingRef.current) return
      completingRef.current = true

      try {
        if (currentTimer.mode === 'focus') {
          const durationMinutes = Math.min(
            240,
            Math.max(1, Math.round(currentTimer.durationSec / 60))
          )
          await createSessionMutation.mutateAsync({
            task_id: currentTimer.taskId,
            duration_minutes: durationMinutes,
            started_at: new Date(currentTimer.startedAt).toISOString(),
          })

          playBeep()
          toast.success(
            `Sesi fokus selesai (${durationMinutes} menit)! Waktunya istirahat.`
          )

          setNow(Date.now())
          setTimer({
            taskId: currentTimer.taskId,
            taskTitle: currentTimer.taskTitle,
            mode: 'break',
            startedAt: Date.now(),
            durationSec: breakMinutes * 60,
            status: 'running',
          })
        } else {
          playBeep()
          toast.success('Waktu istirahat selesai! Siap fokus lagi?')
          setTimer(IDLE_TIMER)
        }
      } finally {
        completingRef.current = false
      }
    },
    [breakMinutes, createSessionMutation]
  )

  useEffect(() => {
    if (timer.status !== 'running') return

    const tick = () => {
      const currentNow = Date.now()
      setNow(currentNow)
      const rem = timer.durationSec - (currentNow - timer.startedAt) / 1000
      if (rem <= 0) {
        completeFocusOrBreak(timer)
      }
    }

    const intervalId = setInterval(tick, 1000)
    return () => clearInterval(intervalId)
  }, [timer, completeFocusOrBreak])

  const startFocus = useCallback(
    (task) => {
      if (!task?.id) return
      const startedAt = Date.now()
      setNow(startedAt)
      setTimer({
        taskId: task.id,
        taskTitle: task.title,
        mode: 'focus',
        startedAt,
        durationSec: focusMinutes * 60,
        status: 'running',
      })
      toast.success(`Timer fokus dimulai: ${task.title}`)
    },
    [focusMinutes]
  )

  const stopTimer = useCallback(async () => {
    if (timer.status !== 'running') return

    const currentTimer = timer
    setTimer(IDLE_TIMER)

    if (currentTimer.mode === 'focus') {
      const elapsedMinutes = Math.floor(
        (Date.now() - currentTimer.startedAt) / 60000
      )
      if (elapsedMinutes >= 1) {
        const clamped = Math.min(240, elapsedMinutes)
        await createSessionMutation.mutateAsync({
          task_id: currentTimer.taskId,
          duration_minutes: clamped,
          started_at: new Date(currentTimer.startedAt).toISOString(),
        })
        toast.success(`Sesi fokus tersimpan (${clamped} menit).`)
      } else {
        toast('Sesi kurang dari 1 menit tidak disimpan.')
      }
    } else {
      toast('Istirahat dihentikan.')
    }
  }, [timer, createSessionMutation])

  const value = {
    timer,
    remainingSec,
    isRunning: timer.status === 'running',
    startFocus,
    stopTimer,
  }

  return (
    <FocusTimerContext.Provider value={value}>
      {children}
    </FocusTimerContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFocusTimer() {
  const context = useContext(FocusTimerContext)
  if (!context) {
    throw new Error('useFocusTimer harus digunakan di dalam FocusTimerProvider')
  }
  return context
}
