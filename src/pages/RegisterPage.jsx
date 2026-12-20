import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Lock, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../contexts/AuthContext.jsx'
import { formatAuthError, validateAuthFields } from '../utils/auth.js'
import AuthLayout from '../components/auth/AuthLayout.jsx'
import Input from '../components/ui/Input.jsx'
import Spinner from '../components/ui/Spinner.jsx'

export default function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting) return
    setFormError('')

    const fieldErrors = validateAuthFields(email, password)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length > 0) return

    setSubmitting(true)
    try {
      const data = await signUp(email.trim(), password)
      if (data.session) {
        toast.success('Akun berhasil dibuat!')
        navigate('/', { replace: true })
      } else {
        toast.success('Pendaftaran berhasil! Silakan cek email untuk verifikasi.')
        navigate('/login', { replace: true })
      }
    } catch (err) {
      const msg = formatAuthError(err)
      setFormError(msg)
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="Mulai perjalanan fokusmu"
      titlePrefix="Buat akun"
      titleAccent="baru"
      subtitle="Mulai atur proyek dan sesi fokusmu secara gratis."
      footerText="Sudah punya akun?"
      footerLinkText="Masuk di sini"
      footerLinkTo="/login"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-5">
          <Input
            label="Email"
            type="email"
            icon={Mail}
            inputMode="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            aria-invalid={Boolean(errors.email || formError)}
          />

          <Input
            label="Kata Sandi"
            type="password"
            icon={Lock}
            autoComplete="new-password"
            placeholder="Minimal 6 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            aria-invalid={Boolean(errors.password || formError)}
          />
        </div>

        {formError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#8a2c4f] bg-[#5c1d3a]/50 px-3.5 py-3 text-sm text-[#ffb3c0]"
          >
            <AlertCircle className="h-[18px] w-[18px] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full h-12 rounded-xl bg-[#f5c542] hover:bg-[#ffd45f] active:translate-y-0.5 text-[#1a1040] text-base font-bold shadow-[0_4px_0_#c99a1e] active:shadow-[0_2px_0_#c99a1e] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1060]"
        >
          {submitting ? (
            <>
              <Spinner size="sm" />
              <span>Memproses…</span>
            </>
          ) : (
            'Daftar'
          )}
        </button>
      </form>
    </AuthLayout>
  )
}
