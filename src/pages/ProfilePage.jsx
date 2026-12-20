import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, LogOut, Mail, ShieldCheck, Timer, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useProfile, useUpdateProfile } from '../hooks/useProfile.js'
import { useSettings, useUpdateSettings } from '../hooks/useSettings.js'
import {
  DEFAULT_BREAK_MIN,
  DEFAULT_FOCUS_MIN,
  PROJECT_COLORS,
  TIMEZONE,
} from '../utils/constants.js'
import Button from '../components/ui/Button.jsx'
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx'
import Input from '../components/ui/Input.jsx'
import Spinner from '../components/ui/Spinner.jsx'

function formatJoinDate(isoString) {
  if (!isoString) return '-'
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: TIMEZONE,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoString))
}

function ProfileForm({ profile, onSave, saving }) {
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [roleTitle, setRoleTitle] = useState(profile?.role_title || '')
  const [bio, setBio] = useState(profile?.bio || '')
  const [dailyGoal, setDailyGoal] = useState(String(profile?.daily_goal_minutes ?? 120))
  const [avatarColor, setAvatarColor] = useState(profile?.avatar_color || '#6c5ce7')
  const [errors, setErrors] = useState({})

  async function handleSubmit(e) {
    e.preventDefault()
    const goalVal = Number(dailyGoal)
    const nextErrors = {}

    if (fullName.trim().length > 100) {
      nextErrors.fullName = 'Nama tampilan maksimal 100 karakter.'
    }
    if (roleTitle.trim().length > 80) {
      nextErrors.roleTitle = 'Peran/jurusan maksimal 80 karakter.'
    }
    if (bio.trim().length > 300) {
      nextErrors.bio = 'Bio maksimal 300 karakter.'
    }
    if (!Number.isInteger(goalVal) || goalVal < 15 || goalVal > 720) {
      nextErrors.dailyGoal = 'Target fokus harian harus antara 15 sampai 720 menit.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    await onSave({
      full_name: fullName,
      role_title: roleTitle,
      bio,
      daily_goal_minutes: goalVal,
      avatar_color: avatarColor,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Nama Tampilan"
          icon={User}
          placeholder="Misal: Aditia Pratama"
          maxLength={100}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
        />

        <Input
          label="Peran / Jurusan (opsional)"
          placeholder="Misal: Mahasiswa Informatika"
          maxLength={80}
          value={roleTitle}
          onChange={(e) => setRoleTitle(e.target.value)}
          error={errors.roleTitle}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="profile-bio" className="block text-sm font-semibold text-white">
          Bio Singkat (opsional)
        </label>
        <textarea
          id="profile-bio"
          rows={3}
          maxLength={300}
          placeholder="Tulis target atau catatan fokusmu..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full rounded-xl border border-[#2f2490] px-3.5 py-2.5 text-sm bg-[#0f0838] text-white placeholder:text-[#5f54b8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]/40 focus-visible:border-[#f5c542]"
        />
        {errors.bio && <p className="text-xs text-[#ffb3c0]">{errors.bio}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <Input
          label="Target Fokus Harian (menit)"
          type="number"
          min={15}
          max={720}
          value={dailyGoal}
          onChange={(e) => setDailyGoal(e.target.value)}
          error={errors.dailyGoal}
        />

        <div className="space-y-2">
          <span className="block text-sm font-semibold text-white">Warna Avatar</span>
          <div className="flex flex-wrap gap-2 pt-1">
            {['#6c5ce7', ...PROJECT_COLORS].map((preset) => {
              const selected = avatarColor === preset
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAvatarColor(preset)}
                  aria-label={`Pilih warna avatar ${preset}`}
                  aria-pressed={selected}
                  style={{ backgroundColor: preset }}
                  className={`h-8 w-8 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542] ${
                    selected
                      ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#1a1150]'
                      : 'hover:scale-105'
                  }`}
                >
                  {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="pt-2">
        <Button type="submit" size="md" loading={saving}>
          Simpan Profil
        </Button>
      </div>
    </form>
  )
}

function TimerSettingsForm({ settings, onSave, saving }) {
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
          Simpan Durasi Timer
        </Button>
      </div>
    </form>
  )
}

export default function ProfilePage() {
  const { user, signOut } = useAuth()
  const { data: profile, isLoading, isError, error, refetch } = useProfile()
  const {
    data: settings,
    isLoading: settingsLoading,
    isError: settingsError,
    error: settingsErrorObj,
    refetch: refetchSettings,
  } = useSettings()
  const updateProfileMutation = useUpdateProfile()
  const updateSettingsMutation = useUpdateSettings()
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'
  const avatarInitial = displayName.charAt(0).toUpperCase()
  const avatarColor = profile?.avatar_color || '#6c5ce7'

  async function handleSignOut() {
    setLoggingOut(true)
    try {
      await signOut()
      setConfirmLogoutOpen(false)
      toast.success('Berhasil keluar.')
    } catch {
      toast.error('Gagal keluar. Silakan coba lagi.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl space-y-5"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Profil</h1>
        <p className="text-sm text-[#c9c2f5] mt-1">
          Kelola informasi akun, target fokus harian, dan durasi timer Pomodoro.
        </p>
      </div>

      {/* Kartu Ringkasan Identitas User */}
      <section
        style={{ background: 'linear-gradient(135deg, #2a1f8f, #1a1150)' }}
        className="rounded-3xl border border-[#3b2cb0] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div
            className="w-16 h-16 rounded-full grid place-items-center text-2xl font-extrabold text-white shrink-0 shadow-lg"
            style={{ backgroundColor: avatarColor }}
          >
            {avatarInitial}
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold text-white truncate">{displayName}</h2>
            {profile?.role_title && (
              <p className="text-sm font-semibold text-[#3fe0c5] truncate">{profile.role_title}</p>
            )}
            <p className="text-xs sm:text-sm text-[#c9c2f5] flex items-center gap-1.5 mt-1 truncate">
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{user?.email}</span>
            </p>
          </div>
        </div>

        <div className="text-xs text-[#b4acf0]">
          Bergabung sejak <span className="font-semibold text-white">{formatJoinDate(user?.created_at)}</span>
        </div>
      </section>

      {profile?._needsMigration && (
        <div
          role="status"
          className="rounded-2xl border border-[#8a6c1a] bg-[#5a4710]/40 px-4 py-3 text-xs sm:text-sm text-[#f5c542]"
        >
          Tabel <code className="font-semibold">profiles</code> belum tersedia di Supabase. Jalankan file migrasi SQL terlebih dahulu agar perubahan profil tersimpan permanen.
        </div>
      )}

      {/* Form Edit Profil */}
      <section className="rounded-3xl border border-[#2f2380] bg-[#1a1150] p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-white">Informasi Pengguna</h2>

        {isLoading ? (
          <div className="py-4 flex items-center gap-2 text-sm text-[#c9c2f5]">
            <Spinner size="sm" />
            <span>Memuat profil...</span>
          </div>
        ) : isError ? (
          <div className="space-y-3">
            <p className="text-sm text-[#ff8fab]">
              Gagal memuat profil: {error?.message || 'Terjadi kesalahan.'}
            </p>
            <Button variant="secondary" size="sm" onClick={() => refetch()}>
              Coba lagi
            </Button>
          </div>
        ) : (
          <ProfileForm
            key={profile?.updated_at || 'default'}
            profile={profile}
            onSave={(values) => updateProfileMutation.mutateAsync(values)}
            saving={updateProfileMutation.isPending}
          />
        )}
      </section>

      {/* Pengaturan Durasi Timer Pomodoro */}
      <section className="rounded-3xl border border-[#2f2380] bg-[#1a1150] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#f5c542] text-sm font-bold">
          <Timer className="h-4 w-4" aria-hidden="true" />
          <h2 className="text-lg font-extrabold text-white">Durasi Timer Fokus (Pomodoro)</h2>
        </div>

        {settingsLoading ? (
          <div className="py-3 flex items-center gap-2 text-sm text-[#c9c2f5]">
            <Spinner size="sm" />
            <span>Memuat pengaturan timer...</span>
          </div>
        ) : settingsError ? (
          <div className="space-y-3">
            <p className="text-sm text-[#ff8fab]">
              Gagal memuat pengaturan: {settingsErrorObj?.message || 'Terjadi kesalahan.'}
            </p>
            <Button variant="secondary" size="sm" onClick={() => refetchSettings()}>
              Coba lagi
            </Button>
          </div>
        ) : (
          <TimerSettingsForm
            key={settings?.updated_at || 'default'}
            settings={settings}
            onSave={(values) => updateSettingsMutation.mutateAsync(values)}
            saving={updateSettingsMutation.isPending}
          />
        )}
      </section>

      {/* Keamanan Akun */}
      <section className="rounded-3xl border border-[#2f2380] bg-[#1a1150] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#3fe0c5] text-sm font-bold">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Sesi &amp; Keamanan</span>
          </div>
          <p className="text-xs text-[#c9c2f5]">
            Data proyek, tugas, dan sesi fokusmu dilindungi Row Level Security per akun.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          loading={loggingOut}
          onClick={() => setConfirmLogoutOpen(true)}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Keluar dari Akun
        </Button>
      </section>

      <ConfirmDialog
        isOpen={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={handleSignOut}
        title="Keluar dari Akun"
        description="Yakin ingin keluar dari akun FocusBoard?"
        confirmLabel="Keluar"
        loading={loggingOut}
      />
    </motion.div>
  )
}
