import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext.jsx'
import { useSettings, useUpdateSettings } from '../hooks/useSettings.js'
import { DEFAULT_BREAK_MIN, DEFAULT_FOCUS_MIN } from '../utils/constants.js'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Spinner from '../components/ui/Spinner.jsx'

function SettingsForm({ settings, onSave, saving }) {
  const [focusMinutes, setFocusMinutes] = useState(
    String(settings?.focus_minutes ?? DEFAULT_FOCUS_MIN)
  )
  const [breakMinutes, setBreakMinutes] = useState(
    String(settings?.break_minutes ?? DEFAULT_BREAK_MIN)
  )
  const [errors, setErrors] = useState({})

  async function handleSubmit(e) {
    e.preventDefault()
    const focusVal = Number(focusMinutes)
    const breakVal = Number(breakMinutes)
    const nextErrors = {}

    if (!Number.isInteger(focusVal) || focusVal < 1 || focusVal > 180) {
      nextErrors.focus = 'Durasi fokus harus antara 1 sampai 180 menit.'
    }
    if (!Number.isInteger(breakVal) || breakVal < 1 || breakVal > 60) {
      nextErrors.break = 'Durasi istirahat harus antara 1 sampai 60 menit.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    await onSave({
      focus_minutes: focusVal,
      break_minutes: breakVal,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Durasi Fokus (menit)"
          type="number"
          min={1}
          max={180}
          value={focusMinutes}
          onChange={(e) => setFocusMinutes(e.target.value)}
          error={errors.focus}
        />

        <Input
          label="Durasi Istirahat (menit)"
          type="number"
          min={1}
          max={60}
          value={breakMinutes}
          onChange={(e) => setBreakMinutes(e.target.value)}
          error={errors.break}
        />
      </div>

      <div className="pt-1">
        <Button type="submit" size="sm" loading={saving}>
          Simpan Pengaturan
        </Button>
      </div>
    </form>
  )
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { data: settings, isLoading, isError, error, refetch } = useSettings()
  const updateMutation = useUpdateSettings()

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pengaturan</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Atur durasi sesi fokus dan istirahat sesuai ritme kerjamu.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-medium">Timer Fokus (Pomodoro)</h2>

        {isLoading ? (
          <div className="py-4 flex items-center gap-2 text-sm text-slate-500">
            <Spinner size="sm" />
            <span>Memuat pengaturan...</span>
          </div>
        ) : isError ? (
          <div className="space-y-3">
            <p className="text-sm text-red-600 dark:text-red-400">
              Gagal memuat pengaturan: {error?.message || 'Terjadi kesalahan.'}
            </p>
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Coba lagi
            </Button>
          </div>
        ) : (
          <SettingsForm
            key={settings?.updated_at || 'default'}
            settings={settings}
            onSave={(values) => updateMutation.mutateAsync(values)}
            saving={updateMutation.isPending}
          />
        )}
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-medium">Tampilan (Tema)</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pilih tema terang atau gelap sesuai kenyamanan matamu.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={theme === 'light' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setTheme('light')}
          >
            <Sun className="h-4 w-4" aria-hidden="true" />
            Terang
          </Button>
          <Button
            type="button"
            variant={theme === 'dark' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setTheme('dark')}
          >
            <Moon className="h-4 w-4" aria-hidden="true" />
            Gelap
          </Button>
        </div>
      </section>
    </div>
  )
}
